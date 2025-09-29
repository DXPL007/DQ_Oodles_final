const { sequelize } = require('@app/models');
const { Template, TemplatePage, Component, TemplatePageComponent } = require('@app/models');
const logger = require('@logger');

/**
 * Direct Template Sync Controller - No Services Dependency
 * Handles template synchronization directly with models
 */
class TemplateSyncController {

  /**
   * Main sync endpoint - handles complete template sync with transactions
   * POST /api/builder/templates/sync
   */
  static async syncTemplates(req, res) {
    const transaction = await sequelize.transaction();
    
    try {
      logger.info('🚀 Starting new template sync...');
      
      // Step 1: Validate input for new structure
      const validationResult = TemplateSyncController.validateSyncData(req.body);
      if (!validationResult.valid) {
        await transaction.rollback();
        return res.status(400).json({
          success: false,
          error: 'Invalid input data',
          details: validationResult.errors
        });
      }

      const { templates, components, template_pages, template_page_components } = req.body;
      const syncResults = {
        templates: [],
        components: [],
        template_pages: [],
        template_page_components: [],
        errors: []
      };

      // Step 2: Sync templates FIRST (master table)
      logger.info('📂 Syncing templates...');
      for (const templateData of templates) {
        try {
          const result = await TemplateSyncController.syncTemplate(templateData, transaction);
          syncResults.templates.push(result);
          logger.info(`✅ Template synced: ${templateData.name}`);
        } catch (error) {
          logger.error(`❌ Template sync failed: ${templateData.name}`);
          logger.error(`Data: ${JSON.stringify(templateData)}`);
          logger.error(`Error: ${error.message}`);
          logger.error(error.stack);
          syncResults.errors.push({
            type: 'template',
            item: templateData.name,
            error: error.message,
            details: error.errors || null
          });
        }
      }

      // Step 3: Sync components SECOND (independent table)
      logger.info('🧩 Syncing components...');
      for (const componentData of components) {
        try {
          const result = await TemplateSyncController.syncComponent(componentData, transaction);
          syncResults.components.push(result);
          logger.info(`✅ Component synced: ${componentData.name}`);
        } catch (error) {
          logger.error(`❌ Component sync failed: ${componentData.name}`);
          logger.error(`Data: ${JSON.stringify(componentData)}`);
          logger.error(`Error: ${error.message}`);
          logger.error(error.stack);
          syncResults.errors.push({
            type: 'component',
            item: componentData.name,
            error: error.message,
            details: error.errors || null
          });
        }
      }

      // Step 4: Sync template pages THIRD (needs templates)
      logger.info('📄 Syncing template pages...');
      for (const templatePageData of template_pages) {
        try {
          const result = await TemplateSyncController.syncTemplatePage(templatePageData, syncResults.templates, transaction);
          syncResults.template_pages.push(result);
          logger.info(`✅ Template page synced: ${templatePageData.name}`);
        } catch (error) {
          logger.error(`❌ Template page sync failed: ${templatePageData.name}`);
          logger.error(`Data: ${JSON.stringify(templatePageData)}`);
          logger.error(`Error: ${error.message}`);
          logger.error(error.stack);
          syncResults.errors.push({
            type: 'template_page',
            item: templatePageData.name,
            error: error.message,
            details: error.errors || null
          });
        }
      }

      // Step 5: Sync template page components LAST (junction table - needs everything)
      logger.info('🔗 Syncing template page components...');
      for (const tpcData of template_page_components) {
        try {
          const result = await TemplateSyncController.syncTemplatePageComponent(
            tpcData, 
            syncResults.template_pages, 
            syncResults.components, 
            transaction
          );
          syncResults.template_page_components.push(result);
          logger.info(`✅ Template page component synced: ${tpcData.component_name}`);
        } catch (error) {
          logger.error(`❌ Template page component sync failed: ${tpcData.component_name}`);
          logger.error(`Data: ${JSON.stringify(tpcData)}`);
          logger.error(`Error: ${error.message}`);
          logger.error(error.stack);
          syncResults.errors.push({
            type: 'template_page_component',
            item: tpcData.component_name,
            error: error.message,
            details: error.errors || null
          });
        }
      }

      // Step 6: Check for errors and decide commit/rollback
      if (syncResults.errors.length > 0) {
        await transaction.rollback();
        logger.error(`❌ Sync failed with ${syncResults.errors.length} errors. Transaction rolled back.`);
        
        return res.status(400).json({
          success: false,
          message: `Sync failed with ${syncResults.errors.length} errors`,
          data: {
            synced: {
              templates: syncResults.templates.length,
              components: syncResults.components.length,
              template_pages: syncResults.template_pages.length,
              template_page_components: syncResults.template_page_components.length
            },
            errors: syncResults.errors
          }
        });
      }

      // Step 7: Commit transaction
      await transaction.commit();
      logger.info('✅ New template sync completed successfully!');

      return res.status(200).json({
        success: true,
        message: 'Templates synced successfully',
        data: {
          synced: {
            templates: syncResults.templates.length,
            components: syncResults.components.length,
            template_pages: syncResults.template_pages.length,
            template_page_components: syncResults.template_page_components.length
          },
          results: syncResults
        }
      });

    } catch (error) {
      await transaction.rollback();
      logger.error('❌ Template sync failed (outer catch)');
      logger.error(`Request body: ${JSON.stringify(req.body)}`);
      logger.error(`Error: ${error.message}`);
      logger.error(error.stack);
      return res.status(500).json({
        success: false,
        error: 'Template sync failed',
        details: error.message
      });
    }
  }

  /**
   * Validate sync data structure for new schema
   */
  static validateSyncData(data) {
    const errors = [];

    if (!data) {
      errors.push('Request body is required');
    }

    if (!data.templates || !Array.isArray(data.templates)) {
      errors.push('templates array is required');
    }

    if (!data.components || !Array.isArray(data.components)) {
      errors.push('components array is required');
    }

    if (!data.template_pages || !Array.isArray(data.template_pages)) {
      errors.push('template_pages array is required');
    }

    if (!data.template_page_components || !Array.isArray(data.template_page_components)) {
      errors.push('template_page_components array is required');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  /**
   * Sync single template (upsert) - Direct model operations
   */
  static async syncTemplate(templateData, transaction) {
    const [template, created] = await Template.findOrCreate({
      where: { name: templateData.name },
      defaults: {
        id: templateData.id,
        name: templateData.name,
        description: templateData.description
      },
      transaction
    });

    // Update if exists and data changed
    if (!created) {
      await template.update({
        id: templateData.id,
        name: templateData.name,
        description: templateData.description
      }, { transaction });
    }

    return {
      id: template.id,
      name: template.name,
      action: created ? 'created' : 'updated',
      original_id: templateData.id
    };
  }

  /**
   * Sync single component (upsert) - Direct model operations
   */
  static async syncComponent(componentData, transaction) {
    // Now components are unique per template
    const [component, created] = await Component.findOrCreate({
      where: { 
        name: componentData.name,
        template_id: componentData.template_id 
      },
      defaults: {
        name: componentData.name,
        template_id: componentData.template_id,
        props_schema: componentData.props_schema || {},
        cdn_paths: componentData.cdn_paths || {
          external: { js: '', css: '' },
          standalone: { js: '', css: '' }
        }
      },
      transaction
    });

    // Update if exists and data changed
    if (!created) {
      await component.update({
        props_schema: componentData.props_schema || {},
        cdn_paths: componentData.cdn_paths || {
          external: { js: '', css: '' },
          standalone: { js: '', css: '' }
        }
      }, { transaction });
    }

    logger.info(`🔄 Component ${created ? 'created' : 'updated'}: ${componentData.name} (template: ${componentData.template_id})`);

    return {
      id: component.id,
      name: component.name,
      template_id: component.template_id,
      action: created ? 'created' : 'updated'
    };
  }

  /**
   * Sync single template page (upsert) - Direct model operations
   */
  static async syncTemplatePage(templatePageData, templateResults, transaction) {
    const templateResult = templateResults.find(t => t.original_id === templatePageData.template_id);
    if (!templateResult) {
      throw new Error(`Template ${templatePageData.template_id} not found in sync results`);
    }

    const [templatePage, created] = await TemplatePage.findOrCreate({
      where: { 
        template_id: templateResult.id,
        path: templatePageData.path 
      },
      defaults: {
        template_id: templateResult.id,
        name: templatePageData.name,
        path: templatePageData.path
      },
      transaction
    });

    // Update if exists and data changed
    if (!created) {
      await templatePage.update({
        name: templatePageData.name,
        path: templatePageData.path
      }, { transaction });
    }

    return {
      id: templatePage.id,
      name: templatePage.name,
      action: created ? 'created' : 'updated',
      original_id: templatePageData.id
    };
  }

  /**
   * Sync template page component (junction table) - Direct model operations
   */
  static async syncTemplatePageComponent(tpcData, templatePageResults, componentResults, transaction) {
    // Find template page ID
    const templatePageResult = templatePageResults.find(tp => tp.original_id === tpcData.template_page_id);
    if (!templatePageResult) {
      throw new Error(`Template page ${tpcData.template_page_id} not found in sync results`);
    }

    // Find component ID
    const componentResult = componentResults.find(c => c.name === tpcData.component_name);
    if (!componentResult) {
      throw new Error(`Component ${tpcData.component_name} not found in sync results`);
    }

    const [templatePageComponent, created] = await TemplatePageComponent.findOrCreate({
      where: {
        template_page_id: templatePageResult.id,
        component_id: componentResult.id
      },
      defaults: {
        template_page_id: templatePageResult.id,
        component_id: componentResult.id,
        ai_instructions: tpcData.ai_instructions || null,
        order_index: tpcData.order_index || 0,
        default_data: tpcData.default_data || {},
        default_properties: tpcData.default_properties || {}
      },
      transaction
    });

    // Update if exists and data changed
    if (!created) {
      await templatePageComponent.update({
        ai_instructions: tpcData.ai_instructions || null,
        order_index: tpcData.order_index || 0,
        default_data: tpcData.default_data || {},
        default_properties: tpcData.default_properties || {}
      }, { transaction });
    }

    return {
      id: templatePageComponent.id,
      component_name: tpcData.component_name,
      order_index: templatePageComponent.order_index,
      action: created ? 'created' : 'updated'
    };
  }

  /**
   * Get sync status for new structure - Direct model operations
   */
  static async getSyncStatus(req, res) {
    try {
      const templateCount = await Template.count();
      const componentCount = await Component.count();
      const templatePageCount = await TemplatePage.count();
      const templatePageComponentCount = await TemplatePageComponent.count();
      
      res.json({
        success: true,
        data: {
          database_counts: {
            templates: templateCount,
            components: componentCount,
            template_pages: templatePageCount,
            template_page_components: templatePageComponentCount
          }
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to get sync status',
        details: error.message
      });
    }
  }

  /**
   * Test endpoint
   */
  static async test(req, res) {
    try {
      res.json({
        success: true,
        message: 'New Builder API is working',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = TemplateSyncController;
const db = require('@models');
const logger = require('@logger');
const { v4: uuidv4 } = require('uuid');

const Template = db.Template;
const TemplatePage = db.TemplatePage;
const Component = db.Component;
const TemplatePageComponent = db.TemplatePageComponent;
const Project = db.Project;
const ProjectPage = db.ProjectPage;
const ProjectPageComponent = db.ProjectPageComponent;

/**
 * New Builder Service - Updated for new database structure
 * Uses junction tables for proper relationships
 */



async function cloneTemplateToProject(templateId, projectId , transaction = null) {
  // const transaction = await TemplatePage.sequelize.transaction();

  try {
    // 1. Fetch all template pages
    const templatePages = await TemplatePage.findAll({
      where: { template_id: templateId },
      include: [
        { 
          model: TemplatePageComponent,
          include: [{ model: Component }]  // Include component details to get names
        }
      ]
    });


    if (!templatePages.length) throw new Error('No template pages found');

    const pageMap = {};
    
    // Step 1: Identify shared navbar/footer components and their reference data
    const sharedComponentData = new Map();
    
    for (const tPage of templatePages) {
      for (const tComp of tPage.TemplatePageComponents) {
        const componentName = tComp.Component?.name;
        if (componentName === 'Navbar' || componentName === 'navbar_section') {
          if (!sharedComponentData.has('navbar')) {
            sharedComponentData.set('navbar', {
              component_id: tComp.component_id,
              ai_instructions: tComp.ai_instructions,
              data: tComp.default_data,
              properties: tComp.default_properties
            });
            console.log(`SHARED TEMPLATE: Set navbar reference data from component_id ${tComp.component_id}`);
          }
        }
        if (componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section') {
          if (!sharedComponentData.has('footer')) {
            sharedComponentData.set('footer', {
              component_id: tComp.component_id,
              ai_instructions: tComp.ai_instructions,
              data: tComp.default_data,
              properties: tComp.default_properties
            });
            console.log(`SHARED TEMPLATE: Set footer reference data from component_id ${tComp.component_id}`);
          }
        }
      }
    }

    // 2. Clone each TemplatePage into ProjectPage
    for (const tPage of templatePages) {
      const newProjectPage = await ProjectPage.create({
        project_id: projectId,
        name: tPage.name,
        path: tPage.path
      }, transaction ? { transaction } : {});

      // Map old template_page_id to new project_page_id
      pageMap[tPage.id] = newProjectPage.id;

      // 3. Clone components for each page
      for (const tComp of tPage.TemplatePageComponents) {
        const componentName = tComp.Component?.name;
        
        // Use shared data for navbar/footer components
        let dataToUse = tComp.default_data;
        let propertiesToUse = tComp.default_properties;
        let aiInstructionsToUse = tComp.ai_instructions;
        
        if (componentName === 'Navbar' || componentName === 'navbar_section') {
          const sharedData = sharedComponentData.get('navbar');
          if (sharedData) {
            dataToUse = sharedData.data;
            propertiesToUse = sharedData.properties;
            aiInstructionsToUse = sharedData.ai_instructions;
            console.log(`SHARED TEMPLATE: Using shared navbar data for page ${tPage.name}`);
          }
        }
        if (componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section') {
          const sharedData = sharedComponentData.get('footer');
          if (sharedData) {
            dataToUse = sharedData.data;
            propertiesToUse = sharedData.properties;
            aiInstructionsToUse = sharedData.ai_instructions;
            console.log(`SHARED TEMPLATE: Using shared footer data for page ${tPage.name}`);
          }
        }
        
        try {
          await ProjectPageComponent.create({
            project_page_id: newProjectPage.id,
            component_id: tComp.component_id,
            ai_instructions: aiInstructionsToUse,
            order_index: tComp.order_index,
            data: dataToUse,
            properties: propertiesToUse
          }, transaction ? { transaction } : {});
        } catch (createError) {
          if (createError.name === 'SequelizeUniqueConstraintError' && createError.fields?.id) {
            console.warn(`ID conflict detected, retrying component creation for order_index ${tComp.order_index}`);
            // Retry without specifying ID (let auto-increment handle it)
            await ProjectPageComponent.create({
              project_page_id: newProjectPage.id,
              component_id: tComp.component_id,
              ai_instructions: aiInstructionsToUse,
              order_index: tComp.order_index,
              data: dataToUse,
              properties: propertiesToUse
            }, transaction ? { transaction } : {});
          } else {
            throw createError;
          }
        }
      }
    }

    // await transaction.commit();
    console.log('✅ Template successfully cloned to project');
    // return { success: true, pageMap };

  } catch (error) {
    // await transaction.rollback();
    console.error('❌ Clone failed:', error);
    throw error;
    // return { success: false, error: error.message };
  }
}


/**
 * Get project with all pages and components
 */
const getProjectWithDetails = async (projectId) => {
  try {
    const project = await Project.findOne({
      where: { id: projectId },
      include: [
        {
          model: ProjectPage,
          as: 'pages',
          include: [
            {
              model: ProjectPageComponent,
              as: 'components',
              include: [
                {
                  model: Component,
                  as: 'component'
                }
              ]
            }
          ]
        }
      ]
    });

    if (!project) throw new Error('Project not found');
    return project;

  } catch (err) {
    console.error('❌ getProjectWithPagesAndComponents failed:', err);
    throw err;
  }
};

/**
 * Update project page component data
 */
const updateProjectPageComponent = async (projectPageComponentId, updateData) => {
  const transaction = await db.sequelize.transaction();

  try {
    const projectPageComponent = await ProjectPageComponent.findByPk(projectPageComponentId);

    if (!projectPageComponent) {
      throw new Error('Project page component not found');
    }

    // Update data and properties
    const updatedData = {
      data: updateData.data || projectPageComponent.data,
      properties: updateData.properties || projectPageComponent.properties,
      ai_instructions: updateData.ai_instructions || projectPageComponent.ai_instructions
    };

    await projectPageComponent.update(updatedData, { transaction });

    await transaction.commit();
    return projectPageComponent;

  } catch (error) {
    await transaction.rollback();
    logger.error('❌ updateProjectPageComponent failed');
    logger.error(`ProjectPageComponentId: ${projectPageComponentId}`);
    logger.error(`UpdateData: ${JSON.stringify(updateData)}`);
    logger.error(`Error: ${error.message}`);
    logger.error(error.stack);
    throw error;
  }
};

/**
 * Get available templates for project creation
 */
const getAvailableTemplates = async () => {
  try {
    const templates = await Template.findAll({
      attributes: ['id', 'name', 'description'],
      include: [
        {
          model: TemplatePage,
          attributes: ['id', 'name', 'path'],
          include: [
            {
              model: TemplatePageComponent,
              attributes: ['order_index'],
              include: [
                {
                  model: Component,
                  attributes: ['name']
                }
              ]
            }
          ]
        }
      ]
    });
    return templates;
  } catch (error) {
    logger.error('❌ getAvailableTemplates failed');
    logger.error(`Error: ${error.message}`);
    logger.error(error.stack);
    throw error;
  }
};

/**
 * Clone project from template
 */
const cloneProjectFromTemplate = async (templateId, projectData, userId) => {
  const transaction = await db.sequelize.transaction();

  try {
    // Find template
    const template = await Template.findByPk(templateId);
    if (!template) {
      throw new Error('Template not found');
    }

    // Create project
    const newProjectData = {
      id: uuidv4(),
      security_code: uuidv4(),
      name: projectData.name,
      description: projectData.description,
      font_style: projectData.font_style || 'professional',
      status: 'draft',
      user_id: userId,
      template_id: templateId,
      category: projectData.category
    };

    const project = await Project.create(newProjectData, { transaction });

    // Get template structure
    const templatePages = await TemplatePage.findAll({
      where: { template_id: templateId },
      include: [
        {
          model: TemplatePageComponent,
          include: [Component],
          order: [['order_index', 'ASC']]
        }
      ]
    });

    // Step 1: Identify shared navbar/footer components and their reference data
    const sharedComponentData = new Map();
    
    for (const templatePage of templatePages) {
      for (const tpc of templatePage.TemplatePageComponents) {
        const componentName = tpc.Component?.name;
        if (componentName === 'Navbar' || componentName === 'navbar_section') {
          if (!sharedComponentData.has('navbar')) {
            sharedComponentData.set('navbar', {
              component_id: tpc.component_id,
              ai_instructions: tpc.ai_instructions,
              data: tpc.default_data || {},
              properties: tpc.default_properties || {}
            });
            console.log(`SHARED CLONE: Set navbar reference data from component_id ${tpc.component_id}`);
          }
        }
        if (componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section') {
          if (!sharedComponentData.has('footer')) {
            sharedComponentData.set('footer', {
              component_id: tpc.component_id,
              ai_instructions: tpc.ai_instructions,
              data: tpc.default_data || {},
              properties: tpc.default_properties || {}
            });
            console.log(`SHARED CLONE: Set footer reference data from component_id ${tpc.component_id}`);
          }
        }
      }
    }

    // Clone structure
    for (const templatePage of templatePages) {
      const projectPage = await ProjectPage.create({
        project_id: project.id,
        name: templatePage.name,
        path: templatePage.path
      }, { transaction });

      for (const tpc of templatePage.TemplatePageComponents) {
        const componentName = tpc.Component?.name;
        
        // Use shared data for navbar/footer components
        let dataToUse = tpc.default_data || {};
        let propertiesToUse = tpc.default_properties || {};
        let aiInstructionsToUse = tpc.ai_instructions;
        
        if (componentName === 'Navbar' || componentName === 'navbar_section') {
          const sharedData = sharedComponentData.get('navbar');
          if (sharedData) {
            dataToUse = sharedData.data;
            propertiesToUse = sharedData.properties;
            aiInstructionsToUse = sharedData.ai_instructions;
            console.log(`SHARED CLONE: Using shared navbar data for page ${templatePage.name}`);
          }
        }
        if (componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section') {
          const sharedData = sharedComponentData.get('footer');
          if (sharedData) {
            dataToUse = sharedData.data;
            propertiesToUse = sharedData.properties;
            aiInstructionsToUse = sharedData.ai_instructions;
            console.log(`SHARED CLONE: Using shared footer data for page ${templatePage.name}`);
          }
        }
        
        try {
          await ProjectPageComponent.create({
            project_page_id: projectPage.id,
            component_id: tpc.component_id,
            ai_instructions: aiInstructionsToUse,
            order_index: tpc.order_index,
            data: dataToUse,
            properties: propertiesToUse
          }, { transaction });
        } catch (createError) {
          if (createError.name === 'SequelizeUniqueConstraintError' && createError.fields?.id) {
            console.warn(`ID conflict detected, retrying component creation for order_index ${tpc.order_index}`);
            // Retry without specifying ID (let auto-increment handle it)
            await ProjectPageComponent.create({
              project_page_id: projectPage.id,
              component_id: tpc.component_id,
              ai_instructions: aiInstructionsToUse,
              order_index: tpc.order_index,
              data: dataToUse,
              properties: propertiesToUse
            }, { transaction });
          } else {
            throw createError;
          }
        }
      }
    }

    await transaction.commit();
    return project;

  } catch (error) {
    await transaction.rollback();
    logger.error('❌ cloneProjectFromTemplate failed');
    logger.error(`TemplateId: ${templateId}`);
    logger.error(`ProjectData: ${JSON.stringify(projectData)}`);
    logger.error(`UserId: ${userId}`);
    logger.error(`Error: ${error.message}`);
    logger.error(error.stack);
    throw error;
  }
};

module.exports = {

  getProjectWithDetails,
  updateProjectPageComponent,
  getAvailableTemplates,
  cloneProjectFromTemplate,

  cloneTemplateToProject
};
/**
 * Config Validator Utility
 * Validates template and page configurations
 */

import { TemplateRules } from './template-rules.js';

export class ConfigValidator {
  /**
   * Validate template configuration
   */
  static validateTemplateConfig(template) {
    const errors = [];
    const warnings = [];
    const templatePath = template.path;
    
    // Check required fields using rules
    TemplateRules.TEMPLATE_REQUIRED_FIELDS.forEach(field => {
      if (!template[field]) {
        errors.push(`${field} is required`);
      }
    });
    
    // Validate category
    if (template.category && !TemplateRules.TEMPLATE_CATEGORIES[template.category]) {
      warnings.push(`Unknown category "${template.category}". Available: ${Object.keys(TemplateRules.TEMPLATE_CATEGORIES).join(', ')}`);
    }
    
    if (errors.length > 0) {
      throw new Error(`Template config validation failed for ${templatePath}:\n- ${errors.join('\n- ')}`);
    }
    
    if (warnings.length > 0) {
      console.log(`⚠️  Template warnings for ${template.name}:\n- ${warnings.join('\n- ')}`);
    }
    
    console.log(`✅ Template config valid: ${template.name}`);
  }

  /**
   * Validate page configuration
   */
  static validatePageConfig(page) {
    const errors = [];
    const warnings = [];
    const pagePath = page.path;
    
    // Check required fields using rules
    TemplateRules.PAGE_REQUIRED_FIELDS.forEach(field => {
      if (!page[field]) {
        errors.push(`${field} is required`);
      }
    });
    
    // Validate component_order array
    if (page.component_order && !Array.isArray(page.component_order)) {
      errors.push('component_order must be an array');
    }
    
    // Validate component_config object
    if (page.component_config && typeof page.component_config !== 'object') {
      errors.push('component_config must be an object');
    }
    
    // Check component count
    if (page.component_order && page.component_order.length > TemplateRules.TEMPLATE_STRUCTURE.maxComponentsPerPage) {
      warnings.push(`Page has ${page.component_order.length} components. Consider splitting into multiple pages.`);
    }
    
    // Validate component_config if exists
    if (page.component_config && page.component_order) {
      for (const componentName of page.component_order) {
        if (!page.component_config[componentName]) {
          errors.push(`component_config.${componentName} is required (listed in component_order)`);
        } else {
          this.validateComponentConfig(componentName, page.component_config[componentName], pagePath);
        }
      }
    }
    
    if (errors.length > 0) {
      throw new Error(`Page config validation failed for ${pagePath}:\n- ${errors.join('\n- ')}`);
    }
    
    if (warnings.length > 0) {
      console.log(`⚠️  Page warnings for ${page.name}:\n- ${warnings.join('\n- ')}`);
    }
    
    console.log(`✅ Page config valid: ${page.name}`);
  }

  /**
   * Validate component configuration
   */
  static validateComponentConfig(componentName, componentConfig, pagePath) {
    const errors = [];
    const warnings = [];
    
    // Check required fields using rules
    TemplateRules.COMPONENT_REQUIRED_FIELDS.forEach(field => {
      if (!componentConfig[field]) {
        errors.push(`component_config.${componentName}.${field} is required`);
      }
    });
    
    // Validate component name using rules
    const nameIssues = TemplateRules.validateComponentName(componentName, componentConfig.component_category);
    nameIssues.forEach(issue => warnings.push(`${componentName}: ${issue}`));
    
    // Validate ai_instructions structure
    if (componentConfig.ai_instructions) {
      TemplateRules.AI_INSTRUCTIONS_REQUIRED_FIELDS.forEach(field => {
        if (!componentConfig.ai_instructions[field]) {
          errors.push(`component_config.${componentName}.ai_instructions.${field} is required`);
        }
      });
      
      // Validate AI instruction quality
      const aiIssues = TemplateRules.validateAIInstructions(componentConfig.ai_instructions, componentName);
      aiIssues.forEach(issue => warnings.push(`${componentName} AI instructions: ${issue}`));
    }
    
    if (errors.length > 0) {
      throw new Error(`Component config validation failed for ${pagePath}:\n- ${errors.join('\n- ')}`);
    }
    
    if (warnings.length > 0) {
      console.log(`⚠️  Component warnings for ${componentName}:\n- ${warnings.join('\n- ')}`);
    }
    
    console.log(`✅ Component config valid: ${componentName}`);
  }
}
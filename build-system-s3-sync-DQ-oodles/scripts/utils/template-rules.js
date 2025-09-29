/**
 * Template Rules & Business Logic
 * Contains all business rules, validation rules, and template-specific logic
 */

export class TemplateRules {
  
  // ============ VALIDATION RULES ============
  
  /**
   * Required fields for template config
   */
  static TEMPLATE_REQUIRED_FIELDS = [
    'name',
    'description', 
    'category',
    'author'
  ];

  /**
   * Required fields for page config
   */
  static PAGE_REQUIRED_FIELDS = [
    'name',
    'description',
    'component_order',
    'component_config'
  ];

  /**
   * Required fields for component config
   */
  static COMPONENT_REQUIRED_FIELDS = [
    'component_category',
    'ai_instructions'
  ];

  /**
   * Required fields for AI instructions
   */
  static AI_INSTRUCTIONS_REQUIRED_FIELDS = [
    'content_guidelines',
    'examples'
  ];

  // ============ BUSINESS LOGIC ============

  /**
   * Check if template directory is valid
   */
  static isValidTemplateDirectory(dirName) {
    return dirName.startsWith('template') && /^template\d+$/.test(dirName);
  }

  /**
   * Check if file is a valid JSX component
   */
  static isValidJSXFile(fileName) {
    return fileName.endsWith('.jsx') || fileName.endsWith('.js');
  }

  /**
   * Get component name from file name
   */
  static getComponentNameFromFile(fileName) {
    return fileName.replace(/\.(jsx|js)$/, '');
  }

  /**
   * Generate relative path for templates
   */
  static generateRelativePath(templateName, pageName, fileName = null) {
    if (fileName) {
      return `templates/${templateName}/${pageName}/${fileName}`;
    }
    return `templates/${templateName}/${pageName}`;
  }

  /**
   * Check if component should be included in scan
   */
  static shouldIncludeComponent(componentName, fileName) {
    // Skip test files, stories, etc.
    const skipPatterns = [
      /\.test\./,
      /\.spec\./,
      /\.stories\./,
      /\.example\./
    ];
    
    return !skipPatterns.some(pattern => pattern.test(fileName));
  }

  // ============ TEMPLATE STRUCTURE RULES ============

  /**
   * Expected template directory structure
   */
  static TEMPLATE_STRUCTURE = {
    configFile: 'template.config.json',
    pageConfigFile: 'page.config.json',
    allowedPageDirs: ['home', 'global', 'about', 'contact', 'services', 'blog'],
    requiredGlobalComponents: ['Footer'],
    maxComponentsPerPage: 10
  };

  /**
   * Validate template structure
   */
  static validateTemplateStructure(templatePath, pages) {
    const warnings = [];
    
    // Check if global page exists
    const hasGlobalPage = pages.some(page => page.includes('/global'));
    if (!hasGlobalPage) {
      warnings.push('No global page found - consider adding global components');
    }
    
    // Check component count per page
    pages.forEach(page => {
      if (page.jsx_files && page.jsx_files.length > this.TEMPLATE_STRUCTURE.maxComponentsPerPage) {
        warnings.push(`Page ${page.name} has too many components (${page.jsx_files.length})`);
      }
    });
    
    return warnings;
  }

  // ============ COMPONENT NAMING RULES ============

  /**
   * Component naming conventions
   */
  static COMPONENT_NAMING = {
    // Component names should be PascalCase
    namePattern: /^[A-Z][a-zA-Z0-9]*$/,
    
    // Reserved component names
    reservedNames: ['Component', 'Element', 'Widget'],
    
    // Recommended component names by category
    recommendedNames: {
      'hero_section': ['Hero', 'HeroBanner', 'HeroSection'],
      'footer_section': ['Footer', 'SiteFooter'],
      'header_section': ['Header', 'Navigation', 'Navbar'],
      'services_section': ['Services', 'Features', 'Offerings'],
      'about_section': ['About', 'AboutUs', 'Story'],
      'contact_section': ['Contact', 'ContactForm', 'GetInTouch']
    }
  };

  /**
   * Validate component name
   */
  static validateComponentName(componentName, category) {
    const issues = [];
    
    // Check naming pattern
    if (!this.COMPONENT_NAMING.namePattern.test(componentName)) {
      issues.push('Component name should be PascalCase (e.g., MyComponent)');
    }
    
    // Check reserved names
    if (this.COMPONENT_NAMING.reservedNames.includes(componentName)) {
      issues.push(`"${componentName}" is a reserved name, please use a more specific name`);
    }
    
    // Suggest better names if available
    const recommended = this.COMPONENT_NAMING.recommendedNames[category];
    if (recommended && !recommended.includes(componentName)) {
      issues.push(`Consider using recommended names for ${category}: ${recommended.join(', ')}`);
    }
    
    return issues;
  }

  // ============ PROP VALIDATION RULES ============

  /**
   * Prop naming and type rules
   */
  static PROP_RULES = {
    // Common prop patterns
    textProps: ['title', 'subtitle', 'heading', 'description', 'text', 'label'],
    actionProps: ['buttonText', 'cta', 'linkText', 'actionLabel'],
    mediaProps: ['image', 'img', 'photo', 'video', 'icon'],
    dataProps: ['items', 'list', 'data', 'content'],
    
    // Prop naming conventions
    namePattern: /^[a-z][a-zA-Z0-9]*$/,
    
    // Maximum prop count per component
    maxPropsPerComponent: 15
  };

  /**
   * Validate prop structure
   */
  static validateProps(props, componentName) {
    const issues = [];
    
    // Check prop count
    const propCount = Object.keys(props).length;
    if (propCount > this.PROP_RULES.maxPropsPerComponent) {
      issues.push(`Component has too many props (${propCount}). Consider grouping related props into objects.`);
    }
    
    // Check prop naming
    Object.keys(props).forEach(propName => {
      if (!this.PROP_RULES.namePattern.test(propName)) {
        issues.push(`Prop "${propName}" should be camelCase`);
      }
    });
    
    return issues;
  }

  // ============ AI INSTRUCTIONS RULES ============

  /**
   * AI instruction quality rules
   */
  static AI_INSTRUCTION_RULES = {
    minGuidelineLength: 10,
    maxGuidelineLength: 200,
    minExamples: 1,
    maxExamples: 5,
    
    // Required guideline types
    requiredGuidelines: ['content_guidelines'],
    
    // Quality checks
    qualityChecks: {
      hasSpecificInstructions: true,
      hasExamples: true,
      hasContentGuidelines: true
    }
  };

  /**
   * Validate AI instructions quality
   */
  static validateAIInstructions(aiInstructions, componentName) {
    const issues = [];
    
    // Check content guidelines
    if (aiInstructions.content_guidelines) {
      Object.entries(aiInstructions.content_guidelines).forEach(([key, guideline]) => {
        if (typeof guideline === 'string') {
          if (guideline.length < this.AI_INSTRUCTION_RULES.minGuidelineLength) {
            issues.push(`Guideline for "${key}" is too short. Provide more specific instructions.`);
          }
          if (guideline.length > this.AI_INSTRUCTION_RULES.maxGuidelineLength) {
            issues.push(`Guideline for "${key}" is too long. Keep it concise.`);
          }
        }
      });
    }
    
    // Check examples
    if (aiInstructions.examples) {
      Object.entries(aiInstructions.examples).forEach(([key, examples]) => {
        if (Array.isArray(examples)) {
          if (examples.length < this.AI_INSTRUCTION_RULES.minExamples) {
            issues.push(`Need more examples for "${key}"`);
          }
          if (examples.length > this.AI_INSTRUCTION_RULES.maxExamples) {
            issues.push(`Too many examples for "${key}". Keep it focused.`);
          }
        }
      });
    }
    
    return issues;
  }

  // ============ TEMPLATE CATEGORIES ============

  /**
   * Supported template categories and their rules
   */
  static TEMPLATE_CATEGORIES = {
    'business': {
      description: 'Professional business websites',
      requiredPages: ['home', 'about', 'services', 'contact'],
      recommendedComponents: ['Hero', 'Services', 'About', 'Contact', 'Footer']
    },
    'portfolio': {
      description: 'Personal or creative portfolios',
      requiredPages: ['home', 'portfolio', 'about', 'contact'],
      recommendedComponents: ['Hero', 'Portfolio', 'About', 'Contact', 'Footer']
    },
    'blog': {
      description: 'Blog or content websites',
      requiredPages: ['home', 'blog', 'about'],
      recommendedComponents: ['Hero', 'BlogList', 'About', 'Footer']
    },
    'ecommerce': {
      description: 'Online store websites',
      requiredPages: ['home', 'products', 'cart', 'checkout'],
      recommendedComponents: ['Hero', 'Products', 'Cart', 'Footer']
    },
    'test': {
      description: 'Test templates for development',
      requiredPages: ['test-page'],
      recommendedComponents: ['TestComponent']
    }
  };

  /**
   * Get category rules
   */
  static getCategoryRules(category) {
    return this.TEMPLATE_CATEGORIES[category] || this.TEMPLATE_CATEGORIES['business'];
  }

  /**
   * Validate template against category rules
   */
  static validateTemplateCategory(template, pages) {
    const categoryRules = this.getCategoryRules(template.category);
    const issues = [];
    
    // Check required pages
    const pageNames = pages.map(page => page.name.toLowerCase());
    categoryRules.requiredPages.forEach(requiredPage => {
      if (!pageNames.some(pageName => pageName.includes(requiredPage))) {
        issues.push(`Missing required page for ${template.category} template: ${requiredPage}`);
      }
    });
    
    return issues;
  }
}
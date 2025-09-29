import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { PropParser } from './utils/prop-parser.js';
import { SchemaGenerator } from './utils/schema-generator.js';
import { ConfigValidator } from './utils/config-validator.js';

// Load environment variables
dotenv.config();

// ES module equivalents for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * New Template Scanner - For new database structure
 * Scans new template structure with components/ and pages/ folders
 */
class NewTemplateScanner {
  constructor(templatesPath = process.env.TEMPLATES_PATH || '../templates') {
    this.templatesPath = path.resolve(__dirname, templatesPath);
    this.scannedData = {
      templates: [],
      template_pages: [],
      components: [],
      template_page_components: []
    };
  }

  /**
   * Main scan function
   */
  async scan() {
    console.log('🔍 Starting new template scan...');
    console.log('📁 Templates path:', this.templatesPath);

    try {
      this.validateTemplatesDirectory();
      await this.scanTemplateDirectories();
      
      console.log('✅ New template scan completed successfully!');
      return this.scannedData;
    } catch (error) {
      console.error('❌ Template scan failed:', error.message);
      throw error;
    }
  }

  /**
   * Validate templates directory exists
   */
  validateTemplatesDirectory() {
    if (!fs.existsSync(this.templatesPath)) {
      throw new Error(`Templates directory not found: ${this.templatesPath}`);
    }
  }

  /**
   * Scan template directories (template1, template2, etc.)
   */
  async scanTemplateDirectories() {
    const templateDirs = this.getTemplateDirectories();
    console.log('📂 Found template directories:', templateDirs);

    for (const templateDir of templateDirs) {
      const templatePath = path.join(this.templatesPath, templateDir);
      
      // Read template config
      const templateConfig = this.readConfig(templatePath, 'template.config.json');
      const template = this.createTemplateObject(templateDir, templateConfig);
      this.scannedData.templates.push(template);

      // Scan components in this template
      await this.scanTemplateComponents(templateDir, templatePath);
      
      // Scan pages in this template
      await this.scanTemplatePages(templateDir, templatePath);
    }
  }

  /**
   * Get template directories from filesystem
   */
  getTemplateDirectories() {
    return fs.readdirSync(this.templatesPath)
      .filter(item => {
        const fullPath = path.join(this.templatesPath, item);
        return fs.statSync(fullPath).isDirectory() && item.startsWith('template');
      });
  }

  /**
   * Create template object
   */
  createTemplateObject(templateDir, templateConfig) {
    return {
      id: templateDir,
      name: templateConfig?.name || templateDir,
      description: templateConfig?.description || null,
      category: templateConfig?.category || null,
      tags: templateConfig?.tags || [],
      author: templateConfig?.author || null,
      preview_image: templateConfig?.preview_image || null
    };
  }

  /**
   * Scan components in template/components/ folder
   */
  async scanTemplateComponents(templateName, templatePath) {
    const componentsPath = path.join(templatePath, 'components');
    
    if (!fs.existsSync(componentsPath)) {
      console.warn(`⚠️  No components folder found in ${templateName}`);
      return;
    }

    const componentDirs = this.getDirectories(componentsPath);
    console.log(`🧩 Found components in ${templateName}:`, componentDirs);

    for (const componentDir of componentDirs) {
      const componentPath = path.join(componentsPath, componentDir);
      
      // Read component config
      const componentConfig = this.readConfig(componentPath, 'component.config.json');
      if (!componentConfig) {
        console.warn(`⚠️  No component.config.json found for ${componentDir}`);
        continue;
      }

      // Find JSX file
      const jsxFile = this.findJSXFile(componentPath, componentDir);
      if (!jsxFile) {
        console.warn(`⚠️  No JSX file found for ${componentDir}`);
        continue;
      }

      // Parse component
      const component = await this.parseComponent(
        templateName, 
        componentDir, 
        componentConfig, 
        jsxFile
      );
      
      this.scannedData.components.push(component);
    }
  }

  /**
   * Scan pages in template/pages/ folder
   */
  async scanTemplatePages(templateName, templatePath) {
    const pagesPath = path.join(templatePath, 'pages');
    
    if (!fs.existsSync(pagesPath)) {
      console.warn(`⚠️  No pages folder found in ${templateName}`);
      return;
    }

    const pageDirs = this.getDirectories(pagesPath);
    console.log(`📄 Found pages in ${templateName}:`, pageDirs);

    for (const pageDir of pageDirs) {
      const pagePath = path.join(pagesPath, pageDir);
      
      // Read page config
      const pageConfig = this.readConfig(pagePath, 'page.config.json');
      if (!pageConfig) {
        console.warn(`⚠️  No page.config.json found for ${pageDir}`);
        continue;
      }

      // Create template page
      const templatePage = this.createTemplatePageObject(templateName, pageDir, pageConfig);
      this.scannedData.template_pages.push(templatePage);

      // Create template page components
      if (pageConfig.page_components) {
        for (const pageComponent of pageConfig.page_components) {
          const templatePageComponent = this.createTemplatePageComponentObject(
            templatePage.id,
            pageComponent
          );
          this.scannedData.template_page_components.push(templatePageComponent);
        }
      }
    }
  }

  /**
   * Create template page object
   */
  createTemplatePageObject(templateName, pageDir, pageConfig) {
    return {
      id: `${templateName}_${pageDir}`, // Unique ID
      template_id: templateName,
      name: pageConfig.name || pageDir,
      path: pageConfig.path || `/${pageDir}`,
      description: pageConfig.description || null
    };
  }

  /**
   * Create template page component object
   */
  createTemplatePageComponentObject(templatePageId, pageComponent) {
    return {
      template_page_id: templatePageId,
      component_name: pageComponent.component_name,
      ai_instructions: pageComponent.ai_instructions || null,
      order_index: pageComponent.order_index || 0,
      default_data: pageComponent.default_data || {},
      default_properties: pageComponent.default_properties || {}
    };
  }

  /**
   * Parse component JSX file
   */
  async parseComponent(templateName, componentName, componentConfig, jsxFile) {
    const fullPath = path.join(this.templatesPath, templateName, 'components', componentName, jsxFile);
    const content = fs.readFileSync(fullPath, 'utf8');
    
    // Extract default props from JSX
    const defaultProps = PropParser.extractDefaultProps(content);
    
    return {
      name: componentName,
      template_id: templateName,
      props_schema: componentConfig.props_schema || {},
      cdn_paths: componentConfig.cdn_paths || {
        external: { js: '', css: '' },
        standalone: { js: '', css: '' }
      },
      default_props: defaultProps,
      file_path: `templates/${templateName}/components/${componentName}/${jsxFile}`
    };
  }

  /**
   * Find JSX file in component directory
   */
  findJSXFile(componentPath, componentName) {
    const files = fs.readdirSync(componentPath);
    return files.find(file => 
      file.endsWith('.jsx') || file.endsWith('.js')
    );
  }

  /**
   * Get directories from a path
   */
  getDirectories(dirPath) {
    return fs.readdirSync(dirPath)
      .filter(item => {
        const fullPath = path.join(dirPath, item);
        return fs.statSync(fullPath).isDirectory();
      });
  }

  /**
   * Generic config reader
   */
  readConfig(dirPath, configFileName) {
    const configPath = path.join(dirPath, configFileName);
    
    try {
      if (fs.existsSync(configPath)) {
        const configContent = fs.readFileSync(configPath, 'utf8');
        return JSON.parse(configContent);
      }
    } catch (error) {
      console.warn(`⚠️  Failed to read config: ${configPath}`, error.message);
    }
    
    return null;
  }

  /**
   * Print scan results summary
   */
  printSummary() {
    console.log('\n📊 New Scan Summary:');
    console.log(`📂 Templates found: ${this.scannedData.templates.length}`);
    console.log(`📄 Template pages found: ${this.scannedData.template_pages.length}`);
    console.log(`🧩 Components found: ${this.scannedData.components.length}`);
    console.log(`🔗 Template page components: ${this.scannedData.template_page_components.length}`);
    
    this.printDetailedBreakdown();
  }

  /**
   * Print detailed breakdown
   */
  printDetailedBreakdown() {
    console.log('\n📋 Detailed breakdown:');
    
    this.scannedData.templates.forEach(template => {
      console.log(`\n📂 Template: ${template.name}`);
      
      const templatePages = this.scannedData.template_pages.filter(p => p.template_id === template.id);
      templatePages.forEach(page => {
        console.log(`  📄 Page: ${page.name} (${page.path})`);
        
        const pageComponents = this.scannedData.template_page_components.filter(
          pc => pc.template_page_id === page.id
        );
        pageComponents.forEach(pc => {
          console.log(`    🧩 ${pc.component_name} (order: ${pc.order_index})`);
        });
      });
    });
  }

  /**
   * Save scan results to file
   */
  saveResults(outputPath = null) {
    const outputFile = outputPath || process.env.SCANNER_OUTPUT_PATH || 'new-scanned-templates.json';
    const resolvedOutputFile = path.isAbsolute(outputFile) ? outputFile : path.join(__dirname, outputFile);
    
    fs.writeFileSync(resolvedOutputFile, JSON.stringify(this.scannedData, null, 2));
    console.log(`\n💾 Results saved to: ${resolvedOutputFile}`);
    
    return resolvedOutputFile;
  }
}

export default NewTemplateScanner;

// CLI usage
if (import.meta.url === `file://${process.argv[1]}`) {
  const scanner = new NewTemplateScanner();
  
  scanner.scan()
    .then(() => {
      scanner.printSummary();
      scanner.saveResults();
    })
    .catch(error => {
      console.error('❌ Scan failed:', error);
      process.exit(1);
    });
}
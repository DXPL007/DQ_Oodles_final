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
 * Template Scanner - Extracts component data from build-system templates
 * Scans JSX files and generates structured data for database insertion
 */
class TemplateScanner {
  constructor(templatesPath = process.env.TEMPLATES_PATH || '../templates') {
    this.templatesPath = path.resolve(__dirname, templatesPath);
    this.scannedData = {
      templates: [],
      pages: [],
      components: []
    };
  }

  /**
   * Main scan function - orchestrates the entire scanning process
   */
  async scan() {
    console.log('🔍 Starting template scan...');
    console.log('📁 Templates path:', this.templatesPath);

    try {
      this.validateTemplatesDirectory();
      await this.scanTemplateDirectories();
      this.validateConfigurations();
      await this.scanComponents();

      console.log('✅ Template scan completed successfully!');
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
   * Validate all template and page configurations
   */
  validateConfigurations() {
    console.log('🔍 Validating configurations...');
    
    this.scannedData.templates.forEach(template => {
      ConfigValidator.validateTemplateConfig(template);
    });
    
    this.scannedData.pages.forEach(page => {
      ConfigValidator.validatePageConfig(page);
    });
    
    console.log('✅ All configurations validated successfully!');
  }

  /**
   * Scan for template directories (e.g., template1, template2)
   */
  async scanTemplateDirectories() {
    const templateDirs = this.getTemplateDirectories();
    console.log('📂 Found template directories:', templateDirs);

    for (const templateDir of templateDirs) {
      const templatePath = path.join(this.templatesPath, templateDir);
      const templateConfig = this.readConfig(templatePath, 'template.config.json');
      
      const template = this.createTemplateObject(templateDir, templateConfig);
      this.scannedData.templates.push(template);

      await this.scanPageDirectories(templateDir, templatePath);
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
   * Create template object from config
   */
  createTemplateObject(templateDir, templateConfig) {
    return {
      id: templateDir,
      name: templateConfig?.name || templateDir,
      description: templateConfig?.description || null,
      category: templateConfig?.category || null,
      tags: templateConfig?.tags || [],
      author: templateConfig?.author || null,
      preview_image: templateConfig?.preview_image || null,
      path: `templates/${templateDir}`
    };
  }

  /**
   * Generic config reader with error handling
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
   * Scan for page directories within a template
   */
  async scanPageDirectories(templateName, templatePath) {
    const pageDirs = this.getDirectories(templatePath);
    console.log(`📄 Found page directories in ${templateName}:`, pageDirs);

    for (const pageDir of pageDirs) {
      const pagePath = path.join(templatePath, pageDir);
      const pageConfig = this.readConfig(pagePath, 'page.config.json');
      const jsxFiles = this.findJSXFiles(pagePath, templateName, pageDir);
      
      const page = this.createPageObject(templateName, pageDir, pageConfig, jsxFiles);
      this.scannedData.pages.push(page);
    }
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
   * Create page object from config
   */
  createPageObject(templateName, pageDir, pageConfig, jsxFiles) {
    return {
      template_id: templateName,
      name: pageConfig?.name || pageDir,
      description: pageConfig?.description || null,
      path: `${templateName}/${pageDir}`,
      jsx_files: jsxFiles,
      component_order: pageConfig?.component_order || [],
      component_config: pageConfig?.component_config || {},
      page_components: []
    };
  }

  /**
   * Find all JSX files in a directory
   */
  findJSXFiles(directory, templateName, pageName) {
    return fs.readdirSync(directory)
      .filter(file => /\.(jsx|js)$/.test(file))
      .map(file => ({
        filename: file,
        relativePath: `templates/${templateName}/${pageName}/${file}`,
        componentName: path.basename(file, path.extname(file))
      }));
  }

  /**
   * Scan and parse JSX components to extract props and schemas
   */
  async scanComponents() {
    console.log('🧩 Scanning components...');

    for (const page of this.scannedData.pages) {
      for (const jsxFile of page.jsx_files) {
        try {
          const component = await this.parseJSXComponent(jsxFile, page);
          this.scannedData.components.push(component);
          page.page_components.push(component.name);
        } catch (error) {
          console.warn(`⚠️  Failed to parse component ${jsxFile.filename}:`, error.message);
        }
      }
    }
  }

  /**
   * Parse a JSX file to extract component information
   */
  async parseJSXComponent(jsxFile, page) {
    const fullPath = path.resolve(this.templatesPath, jsxFile.relativePath.replace('templates/', ''));
    const content = fs.readFileSync(fullPath, 'utf8');
    
    const componentName = jsxFile.componentName;
    const componentConfig = this.getComponentConfig(componentName, page);
    
    // Extract and generate schemas
    const defaultProps = PropParser.extractDefaultProps(content);
    const dataSchema = SchemaGenerator.generateDataSchema(defaultProps);
    const propertiesSchema = SchemaGenerator.generatePropertiesSchema(defaultProps);

    // Generate build paths for external and standalone modes
    const buildPaths = this.generateBuildPaths(jsxFile.relativePath, componentName);

    return {
      name: componentName,
      template_id: page.template_id,
      page_name: page.name,
      component_type: componentConfig.component_category,
      file_path: jsxFile.relativePath,
      instructions: componentConfig.ai_instructions,
      data_schema: dataSchema,
      properties_schema: propertiesSchema,
      default_props: defaultProps,
      build_paths: buildPaths
    };
  }

  /**
   * Generate build paths for external and standalone modes
   */
  generateBuildPaths(relativePath, componentName) {
    // Convert templates/template1/global/Footer.jsx -> template1/global/Footer
    const pathWithoutExtension = relativePath
      .replace('templates/', '')
      .replace(/\.(jsx|js)$/, '');
    
    return {
      external: {
        js: `external/${pathWithoutExtension}.bundle.js`,
        css: `external/${pathWithoutExtension}.css`
      },
      standalone: {
        js: `standalone/${pathWithoutExtension}.standalone.bundle.js`,
        css: `standalone/${pathWithoutExtension}.standalone.css`
      }
    };
  }

  /**
   * Get component config with validation
   */
  getComponentConfig(componentName, page) {
    const componentConfig = page.component_config[componentName];
    
    if (!componentConfig) {
      const availableComponents = Object.keys(page.component_config).join(', ');
      throw new Error(
        `Component config not found for ${componentName} in page ${page.name}. ` +
        `Available components: ${availableComponents}`
      );
    }
    
    return componentConfig;
  }

  /**
   * Print scan results summary
   */
  printSummary() {
    console.log('\n📊 Scan Summary:');
    console.log(`📂 Templates found: ${this.scannedData.templates.length}`);
    console.log(`📄 Pages found: ${this.scannedData.pages.length}`);
    console.log(`🧩 Components found: ${this.scannedData.components.length}`);
    
    this.printDetailedBreakdown();
  }

  /**
   * Print detailed breakdown of scan results
   */
  printDetailedBreakdown() {
    console.log('\n📋 Detailed breakdown:');
    
    this.scannedData.templates.forEach(template => {
      console.log(`\n📂 Template: ${template.name}`);
      const templatePages = this.scannedData.pages.filter(p => p.template_id === template.id);
      
      templatePages.forEach(page => {
        console.log(`  📄 Page: ${page.name} (${page.jsx_files.length} components)`);
        page.jsx_files.forEach(file => {
          console.log(`    🧩 ${file.componentName}`);
        });
      });
    });
  }

  /**
   * Save scan results to file
   */
  saveResults(outputPath = null) {
    const outputFile = outputPath || process.env.SCANNER_OUTPUT_PATH || 'scanned-templates.json';
    const resolvedOutputFile = path.isAbsolute(outputFile) ? outputFile : path.join(__dirname, outputFile);
    
    fs.writeFileSync(resolvedOutputFile, JSON.stringify(this.scannedData, null, 2));
    console.log(`\n💾 Results saved to: ${resolvedOutputFile}`);
    
    return resolvedOutputFile;
  }
}

export default TemplateScanner;

// CLI usage
if (import.meta.url === `file://${process.argv[1]}`) {
  const scanner = new TemplateScanner();
  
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
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

// ES module equivalents for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Template Sync API - Uses existing builder APIs to populate database
 * Takes scanned template data and creates database records via API calls
 */
class TemplateSyncAPI {
  constructor(baseURL = process.env.DQ_API_BASE_URL || 'http://localhost:3000', authToken = process.env.DQ_API_AUTH_TOKEN || null) {
    this.baseURL = baseURL;
    this.authToken = authToken;
    this.email = process.env.DQ_API_EMAIL;
    this.password = process.env.DQ_API_PASSWORD;
    this.apiClient = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Content-Type': 'application/json',
        ...(authToken && { 'Authorization': `Bearer ${authToken}` })
      }
    });

    this.syncResults = {
      templates: [],
      pages: [],
      components: [],
      errors: []
    };
  }

  /**
   * Login to get auth token
   */
  async login() {
    if (this.authToken) {
      console.log('🔑 Using provided auth token...');
      return true;
    }

    if (!this.email || !this.password) {
      throw new Error('Either DQ_API_AUTH_TOKEN or both DQ_API_EMAIL and DQ_API_PASSWORD must be provided');
    }

    try {
      console.log('🔐 Logging in to get auth token...');
      const response = await axios.post(`${this.baseURL}/api/auth/login`, {
        email: this.email,
        password: this.password
      });

      // Handle different response formats
      let token = null;

      if (response.data.access_token) {
        // Format: {"access_token": "...", "error": false}
        token = response.data.access_token;
      } else if (response.data.success && response.data.data && response.data.data.token) {
        // Format: {"success": true, "data": {"token": "..."}}
        token = response.data.data.token;
      } else if (response.data.token) {
        // Format: {"token": "..."}
        token = response.data.token;
      }

      if (token) {
        this.authToken = token;

        // Update API client with new token
        this.apiClient.defaults.headers['Authorization'] = `Bearer ${this.authToken}`;

        console.log('✅ Login successful');
        return true;
      } else {
        throw new Error('Login failed: No token found in response');
      }
    } catch (error) {
      if (error.response) {
        throw new Error(`Login failed: ${error.response.data.message || error.response.statusText}`);
      } else {
        throw new Error(`Login failed: ${error.message}`);
      }
    }
  }

  /**
   * Main sync function - sends scanned data to API
   */
  async syncTemplates(scannedData) {
    if (process.env.DB_SYNC_ENABLED === 'false') {
      console.log('⏭️  Database sync disabled via DB_SYNC_ENABLED=false');
      return { templates: [], components: [], pages: [], errors: [] };
    }

    console.log('🚀 Starting template sync to database...');

    try {
      // Login first if needed
      await this.login();

      // Send scanned data to API for processing
      const response = await this.apiClient.post('/api/builder/templates/sync', scannedData);

      console.log('🔍 API RESPONSE STATUS:', response.status);
      console.log('🔍 API RESPONSE DATA:', JSON.stringify(response.data, null, 2));

      if (response.data.success) {
        console.log('✅ Template sync completed successfully!');
        // New API returns data.results instead of details
        return response.data.data?.results || response.data.details || response.data.data;
      } else {
        throw new Error(`API returned success: false - ${response.data.error}`);
      }

    } catch (error) {
      console.error('❌ Template sync failed:', error.message);
      throw error;
    }
  }

  /**
   * Preview sync without actually syncing
   */
  async previewSync(scannedData) {
    try {
      // Login first if needed
      await this.login();

      // Send scanned data to API for preview
      const response = await this.apiClient.post('/api/builder/templates/sync-preview', scannedData);

      if (response.data.success) {
        console.log('✅ Preview generated successfully!');
        return response.data.data;
      } else {
        throw new Error(`API returned success: false - ${response.data.error}`);
      }

    } catch (error) {
      console.error('❌ Preview failed:', error.message);
      throw error;
    }
  }

  /**
   * Legacy method - now handled by API
   * @deprecated Use syncTemplates() instead
   */
  // async syncTemplateRecords(templates) {
  //   console.log('📂 Syncing templates...');

  //   for (const template of templates) {
  //     try {
  //       console.log(`📂 Creating template: ${template.name}`);

  //       const templateData = {
  //         name: template.name
  //       };

  //       const response = await this.apiClient.post('/api/builder/templates', templateData);

  //       if (response.data.success) {
  //         const createdTemplate = response.data.data;
  //         this.syncResults.templates.push({
  //           original: template,
  //           created: createdTemplate,
  //           id: createdTemplate.id
  //         });
  //         console.log(`✅ Template created with ID: ${createdTemplate.id}`);
  //       } else {
  //         throw new Error(`API returned success: false`);
  //       }

  //     } catch (error) {
  //       console.error(`❌ Failed to create template ${template.name}:`, error.message);
  //       this.syncResults.errors.push({
  //         type: 'template',
  //         item: template,
  //         error: error.message
  //       });
  //     }
  //   }
  // }

  /**
   * Sync component records to database
   */
  // async syncComponentRecords(components) {
  //   console.log('🧩 Syncing components...');

  //   for (const component of components) {
  //     try {
  //       console.log(`🧩 Creating component: ${component.name}`);

  //       const componentData = {
  //         name: component.name,
  //         instructions: component.instructions,
  //         data_schema: component.data_schema,
  //         properties_schema: component.properties_schema
  //       };

  //       const response = await this.apiClient.post('/api/builder/components', componentData);

  //       if (response.data.success) {
  //         const createdComponent = response.data.data;
  //         this.syncResults.components.push({
  //           original: component,
  //           created: createdComponent,
  //           id: createdComponent.id,
  //           name: component.name
  //         });
  //         console.log(`✅ Component created with ID: ${createdComponent.id}`);
  //       } else {
  //         throw new Error(`API returned success: false`);
  //       }

  //     } catch (error) {
  //       console.error(`❌ Failed to create component ${component.name}:`, error.message);
  //       this.syncResults.errors.push({
  //         type: 'component',
  //         item: component,
  //         error: error.message
  //       });
  //     }
  //   }
  // }

  /**
   * Sync page records to database
   */
  // async syncPageRecords(pages) {
  //   console.log('📄 Syncing pages...');

  //   for (const page of pages) {
  //     try {
  //       console.log(`📄 Creating page: ${page.name} (${page.template_name})`);

  //       // Find template ID
  //       const templateResult = this.syncResults.templates.find(
  //         t => t.original.name === page.template_name
  //       );

  //       if (!templateResult) {
  //         throw new Error(`Template ${page.template_name} not found in sync results`);
  //       }

  //       // Find component IDs
  //       const componentIds = [];
  //       for (const componentName of page.page_components) {
  //         const componentResult = this.syncResults.components.find(
  //           c => c.name === componentName
  //         );
  //         if (componentResult) {
  //           componentIds.push(componentResult.id);
  //         } else {
  //           console.warn(`⚠️  Component ${componentName} not found for page ${page.name}`);
  //         }
  //       }

  //       const pageData = {
  //         template_id: templateResult.id,
  //         name: page.name,
  //         path: page.path,
  //         page_components: componentIds
  //       };

  //       const response = await this.apiClient.post('/api/builder/pages', pageData);

  //       if (response.data.success) {
  //         const createdPage = response.data.data;
  //         this.syncResults.pages.push({
  //           original: page,
  //           created: createdPage,
  //           id: createdPage.id
  //         });
  //         console.log(`✅ Page created with ID: ${createdPage.id}`);
  //       } else {
  //         throw new Error(`API returned success: false`);
  //       }

  //     } catch (error) {
  //       console.error(`❌ Failed to create page ${page.name}:`, error.message);
  //       this.syncResults.errors.push({
  //         type: 'page',
  //         item: page,
  //         error: error.message
  //       });
  //     }
  //   }
  // }

  /**
   * Load scanned data from file
   */
  loadScannedData(filePath) {
    try {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      throw new Error(`Failed to load scanned data from ${filePath}: ${error.message}`);
    }
  }

  /**
   * Print sync results summary
   */
  // printSummary() {
  //   console.log('\n📊 Sync Summary:');
  //   console.log(`📂 Templates synced: ${this.syncResults.templates.length}`);
  //   console.log(`🧩 Components synced: ${this.syncResults.components.length}`);
  //   console.log(`📄 Pages synced: ${this.syncResults.pages.length}`);
  //   console.log(`❌ Errors: ${this.syncResults.errors.length}`);

  //   if (this.syncResults.errors.length > 0) {
  //     console.log('\n❌ Error Details:');
  //     this.syncResults.errors.forEach((error, index) => {
  //       console.log(`${index + 1}. ${error.type}: ${error.item.name || 'Unknown'} - ${error.error}`);
  //     });
  //   }

  //   console.log('\n📋 Created Records:');
  //   this.syncResults.templates.forEach(template => {
  //     console.log(`📂 Template: ${template.original.name} (ID: ${template.id})`);
  //   });

  //   this.syncResults.components.forEach(component => {
  //     console.log(`🧩 Component: ${component.original.name} (ID: ${component.id})`);
  //   });

  //   this.syncResults.pages.forEach(page => {
  //     console.log(`📄 Page: ${page.original.name} (ID: ${page.id})`);
  //   });
  // }

  /**
   * Save sync results to file
   */
  saveSyncResults(outputPath) {
    const results = {
      timestamp: new Date().toISOString(),
      summary: {
        templates: this.syncResults.templates.length,
        components: this.syncResults.components.length,
        pages: this.syncResults.pages.length,
        errors: this.syncResults.errors.length
      },
      details: this.syncResults
    };

    fs.writeFileSync(outputPath, JSON.stringify(results, null, 2));
    console.log(`💾 Sync results saved to: ${outputPath}`);
  }

  /**
   * Test API connectivity
   */
  // async testConnection() {
  //   try {
  //     // Login first if needed
  //     await this.login();

  //     if (process.env.VERBOSE_LOGGING === 'true') {
  //       console.log('🔌 Testing API connection...');
  //     }
  //     const response = await this.apiClient.get('/api/builder/templates');
  //     if (process.env.VERBOSE_LOGGING === 'true') {
  //       console.log('✅ API connection successful');
  //     }
  //     return true;
  //   } catch (error) {
  //     console.error('❌ API connection failed:', error.message);
  //     if (process.env.VERBOSE_LOGGING === 'true') {
  //       console.error('Full error:', error);
  //     }
  //     return false;
  //   }
  // }

  async testConnection() {
    try {
      // Login first if needed
      await this.login();

      if (process.env.VERBOSE_LOGGING === 'true') {
        console.log('🔌 Testing API connection...');
      }
      const response = await this.apiClient.get('/api/builder/test');
      if (process.env.VERBOSE_LOGGING === 'true') {
        console.log('✅ API connection successful');
      }
      return true;
    } catch (error) {
      console.error('❌ API connection failed:', error.message);
      if (process.env.VERBOSE_LOGGING === 'true') {
        console.error('Full error:', error);
      }
      return false;
    }
  }

  /**
   * Clean up - delete all created records (for testing)
   */
  // async cleanup() {
  //   console.log('🧹 Cleaning up created records...');

  //   // Delete in reverse order (pages -> components -> templates)
  //   for (const page of this.syncResults.pages) {
  //     try {
  //       await this.apiClient.delete(`/api/builder/pages/${page.id}`);
  //       console.log(`🗑️  Deleted page: ${page.original.name}`);
  //     } catch (error) {
  //       console.warn(`⚠️  Failed to delete page ${page.original.name}:`, error.message);
  //     }
  //   }

  //   for (const component of this.syncResults.components) {
  //     try {
  //       await this.apiClient.delete(`/api/builder/components/${component.id}`);
  //       console.log(`🗑️  Deleted component: ${component.original.name}`);
  //     } catch (error) {
  //       console.warn(`⚠️  Failed to delete component ${component.original.name}:`, error.message);
  //     }
  //   }

  //   for (const template of this.syncResults.templates) {
  //     try {
  //       await this.apiClient.delete(`/api/builder/templates/${template.id}`);
  //       console.log(`🗑️  Deleted template: ${template.original.name}`);
  //     } catch (error) {
  //       console.warn(`⚠️  Failed to delete template ${template.original.name}:`, error.message);
  //     }
  //   }

  //   console.log('✅ Cleanup completed');
  // }
}

// Export for use in other scripts
export default TemplateSyncAPI;

// CLI usage
// if (import.meta.url === `file://${process.argv[1]}`) {
const { default: TemplateScanner } = await import('./template-scanner.js');
const syncAPI = new TemplateSyncAPI();

async function runSync() {
  try {
    // Test connection first
    const connected = await syncAPI.testConnection();
    if (!connected) {
      console.error('❌ Cannot connect to API. Make sure the dq-apis server is running.');
      process.exit(1);
    }

    // Step 1: Scan templates
    console.log('🔍 Scanning templates...');
    const scanner = new TemplateScanner();
    const scannedData = await scanner.scan();

    // Step 2: Check if preview mode
    const isPreview = process.argv.includes('--preview');

    if (isPreview) {
      // Preview mode
      console.log('👀 Running in preview mode...');
      const previewResults = await syncAPI.previewSync(scannedData);
      console.log('\n📊 Preview Results:');
      console.log(`Would create: ${previewResults.would_create.templates} templates, ${previewResults.would_create.components} components, ${previewResults.would_create.pages} pages`);
    } else {
      // Full sync mode
      console.log('🚀 Running full sync...');
      const syncResults = await syncAPI.syncTemplates(scannedData);

      console.log('\n📊 Sync Results:');
      console.log(`✅ Created: ${syncResults.templates.length} templates, ${syncResults.components.length} components, ${syncResults.pages.length} pages`);
      if (syncResults.errors.length > 0) {
        console.log(`❌ Errors: ${syncResults.errors.length}`);
        syncResults.errors.forEach(error => {
          console.log(`  - ${error.type}: ${error.item.name} - ${error.error}`);
        });
      }

      // Save results
      const resultsPath = path.join(__dirname, 'sync-results.json');
      const results = {
        timestamp: new Date().toISOString(),
        scanned: {
          templates: scannedData.templates.length,
          components: scannedData.components.length,
          pages: scannedData.pages.length
        },
        synced: syncResults
      };
      fs.writeFileSync(resultsPath, JSON.stringify(results, null, 2));
      console.log(`💾 Results saved to: ${resultsPath}`);
    }

  } catch (error) {
    console.error('❌ Operation failed:', error.message);
    process.exit(1);
  }
}

runSync();
// }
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
 * New Template Sync API - For new database structure
 * Syncs data to new database schema with proper relationships
 */
class NewTemplateSyncAPI {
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
      template_pages: [],
      components: [],
      template_page_components: [],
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

      let token = null;
      if (response.data.access_token) {
        token = response.data.access_token;
      } else if (response.data.success && response.data.data && response.data.data.token) {
        token = response.data.data.token;
      } else if (response.data.token) {
        token = response.data.token;
      }

      if (token) {
        this.authToken = token;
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
   * Main sync function - syncs to new database structure
   */
  async syncTemplates(scannedData) {
    if (process.env.DB_SYNC_ENABLED === 'false') {
      console.log('⏭️  Database sync disabled via DB_SYNC_ENABLED=false');
      return { templates: [], components: [], template_pages: [], template_page_components: [], errors: [] };
    }

    console.log('🚀 Starting new template sync to database...');

    try {
      await this.login();

      // Send all data in single request to main sync endpoint
      const response = await this.apiClient.post('/api/builder/templates/sync', scannedData);

      if (response.data.success) {
        console.log('✅ New template sync completed successfully!');
        return response.data.data.results || response.data.data;
      } else {
        throw new Error(`API returned success: false - ${response.data.error}`);
      }

    } catch (error) {
      console.error('❌ Template sync failed:', error.message);
      if (error.response) {
        console.error('❌ Response status:', error.response.status);
        console.error('❌ Response data:', JSON.stringify(error.response.data, null, 2));
      }
      throw error;
    }
  }

  // Individual sync methods removed - using main sync endpoint only

  /**
   * Test API connectivity
   */
  async testConnection() {
    try {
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
  printSummary() {
    console.log('\n📊 New Sync Summary:');
    console.log(`📂 Templates synced: ${this.syncResults.templates.length}`);
    console.log(`🧩 Components synced: ${this.syncResults.components.length}`);
    console.log(`📄 Template pages synced: ${this.syncResults.template_pages.length}`);
    console.log(`🔗 Template page components synced: ${this.syncResults.template_page_components.length}`);
    console.log(`❌ Errors: ${this.syncResults.errors.length}`);

    if (this.syncResults.errors.length > 0) {
      console.log('\n❌ Error Details:');
      this.syncResults.errors.forEach((error, index) => {
        console.log(`${index + 1}. ${error.type}: ${error.item.name || 'Unknown'} - ${error.error}`);
      });
    }
  }

  /**
   * Save sync results to file
   */
  saveSyncResults(outputPath) {
    const results = {
      timestamp: new Date().toISOString(),
      summary: {
        templates: this.syncResults.templates.length,
        components: this.syncResults.components.length,
        template_pages: this.syncResults.template_pages.length,
        template_page_components: this.syncResults.template_page_components.length,
        errors: this.syncResults.errors.length
      },
      details: this.syncResults
    };

    fs.writeFileSync(outputPath, JSON.stringify(results, null, 2));
    console.log(`💾 Sync results saved to: ${outputPath}`);
  }
}

export default NewTemplateSyncAPI;

// CLI usage
if (import.meta.url === `file://${process.argv[1]}`) {
  const { default: NewTemplateScanner } = await import('./new-template-scanner.js');
  const syncAPI = new NewTemplateSyncAPI();

  async function runNewSync() {
    try {
      // Test connection first
      const connected = await syncAPI.testConnection();
      if (!connected) {
        console.error('❌ Cannot connect to API. Make sure the server is running.');
        process.exit(1);
      }

      // Step 1: Scan templates with new scanner
      console.log('🔍 Scanning templates with new scanner...');
      const scanner = new NewTemplateScanner();
      const scannedData = await scanner.scan();

      // Step 2: Sync to database
      console.log('🚀 Running new sync...');
      const syncResults = await syncAPI.syncTemplates(scannedData);

      // Step 3: Print results
      syncAPI.printSummary();

      // Step 4: Save results
      const resultsPath = path.join(__dirname, 'new-sync-results.json');
      const results = {
        timestamp: new Date().toISOString(),
        scanned: {
          templates: scannedData.templates.length,
          components: scannedData.components.length,
          template_pages: scannedData.template_pages.length,
          template_page_components: scannedData.template_page_components.length
        },
        synced: syncResults
      };
      fs.writeFileSync(resultsPath, JSON.stringify(results, null, 2));
      console.log(`💾 Results saved to: ${resultsPath}`);

    } catch (error) {
      console.error('❌ New sync failed:', error.message);
      process.exit(1);
    }
  }

  runNewSync();
}
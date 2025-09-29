// Automatic sitemap generation utility
import { ProjectSettings } from '@/components/modal/site-settings';

interface SitemapPage {
  url: string;
  lastModified: string;
  changeFreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

export class SitemapGenerator {
  /**
   * Generates sitemap XML for the website
   * @param pages - Array of page objects from the project
   * @param settings - Project settings including site name
   * @param baseUrl - Base URL of the website (will be provided during deployment)
   * @returns XML sitemap string
   */
  public static generateSitemap(pages: any[], settings: ProjectSettings, baseUrl: string = 'https://example.com'): string {
    const sitemapPages: SitemapPage[] = [];
    const currentDate = new Date().toISOString();

    // Add all pages from the project
    if (!pages || pages.length === 0) {
      // Fallback: add at least a home page if no pages exist
      sitemapPages.push({
        url: baseUrl,
        lastModified: currentDate,
        changeFreq: 'weekly',
        priority: 1.0
      });
    } else {
      pages.forEach((page, index) => {
        // Use the actual page data from the project
        let pagePath = page.path || page.name || '/';
        
        // Clean up the path
        if (pagePath !== '/' && !pagePath.startsWith('/')) {
          pagePath = '/' + pagePath;
        }
        
        // Convert page names to URL-friendly paths if needed
        if (pagePath !== '/' && pagePath.includes(' ')) {
          pagePath = pagePath.toLowerCase().replace(/\s+/g, '-');
        }
        
        const url = pagePath === '/' ? baseUrl : `${baseUrl}${pagePath}`;
        
        // Analyze components to determine priority and change frequency
        const componentTypes = page.components?.map(c => c.component?.name).filter(Boolean) || [];
        const componentCount = componentTypes.length;
        
        // Calculate priority based on page type and components
        let priority = 0.8;
        if (pagePath === '/' || page.name === 'home') {
          priority = 1.0; // Home page always highest
        } else if (componentTypes.includes('ContactForm') || pagePath.includes('contact')) {
          priority = 0.9; // Contact pages are very important
        } else if (componentTypes.includes('About') || pagePath.includes('about')) {
          priority = 0.8; // About pages are important
        } else if (componentTypes.includes('Testimonials') || componentTypes.includes('Projects')) {
          priority = 0.7; // Portfolio/social proof pages
        } else if (componentCount > 3) {
          priority = 0.8; // Rich content pages
        } else {
          priority = 0.6; // Simple pages
        }
        
        // Determine change frequency based on content type
        let changeFreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never' = 'monthly';
        if (pagePath === '/' || page.name === 'home') {
          changeFreq = 'weekly'; // Home page changes more often
        } else if (componentTypes.includes('Projects') || componentTypes.includes('Testimonials')) {
          changeFreq = 'weekly'; // Portfolio content updates regularly
        } else if (componentTypes.includes('About') || componentTypes.includes('Contact')) {
          changeFreq = 'yearly'; // Static pages change rarely
        }
        
        sitemapPages.push({
          url: url,
          lastModified: page.updated_at || currentDate,
          changeFreq: changeFreq,
          priority: Math.min(priority, 1.0) // Cap at 1.0
        });
        
        console.log(`Added page to sitemap: ${page.name} -> ${url} (${componentTypes.length} components: ${componentTypes.join(', ')})`);
      });
    }

    // Generate XML with proper formatting
    const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>';
    const urlsetOpen = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
    const urlsetClose = '</urlset>';

    const urlEntries = sitemapPages.map(page => `  <url>
    <loc>${this.escapeXml(page.url)}</loc>
    <lastmod>${page.lastModified}</lastmod>
    <changefreq>${page.changeFreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n');

    return `${xmlHeader}\n${urlsetOpen}\n${urlEntries}\n${urlsetClose}`;
  }

  /**
   * Generates a human-readable sitemap preview
   * @param pages - Array of page objects
   * @param settings - Project settings
   * @returns HTML string for preview
   */
  public static generateSitemapPreview(pages: any[], settings: ProjectSettings): string {
    const siteName = settings.siteName || 'Your Website';
    
    const pageList = pages.map((page, index) => {
      const pageName = page.name || `Page ${index + 1}`;
      const pagePath = page.path || '/';
      const priority = page.path === '/' ? 'High' : 'Medium';
      
      return `
        <div class="sitemap-page">
          <div class="page-info">
            <h4>${pageName}</h4>
            <p class="page-path">${pagePath}</p>
          </div>
          <div class="page-meta">
            <span class="priority priority-${priority.toLowerCase()}">${priority} Priority</span>
            <span class="update-freq">Updated Monthly</span>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="sitemap-preview">
        <div class="sitemap-header">
          <h3>${siteName} - Sitemap</h3>
          <p>This sitemap will be automatically generated when your website is deployed.</p>
        </div>
        <div class="sitemap-stats">
          <div class="stat">
            <span class="stat-number">${pages.length}</span>
            <span class="stat-label">Total Pages</span>
          </div>
          <div class="stat">
            <span class="stat-number">1</span>
            <span class="stat-label">Home Page</span>
          </div>
          <div class="stat">
            <span class="stat-number">${pages.length - 1}</span>
            <span class="stat-label">Sub Pages</span>
          </div>
        </div>
        <div class="sitemap-pages">
          ${pageList}
        </div>
        <div class="sitemap-footer">
          <p><strong>SEO Benefits:</strong></p>
          <ul>
            <li>✓ Helps search engines discover all your pages</li>
            <li>✓ Improves indexing speed and accuracy</li>
            <li>✓ Provides metadata about page importance</li>
            <li>✓ Automatically updated when you add/remove pages</li>
          </ul>
        </div>
      </div>
      
      <style>
        .sitemap-preview {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
        }
        .sitemap-header h3 {
          color: #1f2937;
          margin-bottom: 8px;
        }
        .sitemap-header p {
          color: #6b7280;
          margin-bottom: 20px;
        }
        .sitemap-stats {
          display: flex;
          gap: 20px;
          margin-bottom: 24px;
          padding: 16px;
          background: #f9fafb;
          border-radius: 8px;
        }
        .stat {
          text-align: center;
        }
        .stat-number {
          display: block;
          font-size: 24px;
          font-weight: bold;
          color: #3b82f6;
        }
        .stat-label {
          font-size: 12px;
          color: #6b7280;
          text-transform: uppercase;
        }
        .sitemap-page {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          margin-bottom: 8px;
          background: white;
        }
        .page-info h4 {
          margin: 0 0 4px 0;
          color: #1f2937;
          font-size: 14px;
        }
        .page-path {
          margin: 0;
          color: #6b7280;
          font-size: 12px;
          font-family: monospace;
        }
        .page-meta {
          display: flex;
          gap: 8px;
          align-items: center;
        }
        .priority {
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 500;
        }
        .priority-high {
          background: #dcfce7;
          color: #166534;
        }
        .priority-medium {
          background: #fef3c7;
          color: #92400e;
        }
        .update-freq {
          font-size: 11px;
          color: #6b7280;
        }
        .sitemap-footer {
          margin-top: 24px;
          padding: 16px;
          background: #f0f9ff;
          border-radius: 8px;
        }
        .sitemap-footer p {
          margin: 0 0 8px 0;
          color: #1e40af;
          font-weight: 500;
        }
        .sitemap-footer ul {
          margin: 0;
          padding-left: 16px;
        }
        .sitemap-footer li {
          color: #1e40af;
          margin-bottom: 4px;
          font-size: 14px;
        }
      </style>
    `;
  }

  /**
   * Escapes XML special characters
   */
  private static escapeXml(text: string): string {
    const map: { [key: string]: string } = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
  }

  /**
   * Downloads the sitemap as an XML file
   */
  public static downloadSitemap(pages: any[], settings: ProjectSettings, baseUrl?: string): void {
    // Use site name to create a more realistic domain, or use placeholder
    const siteName = settings.siteName || 'mywebsite';
    const cleanSiteName = siteName.toLowerCase().replace(/[^a-z0-9]/g, '');
    const defaultBaseUrl = `https://${cleanSiteName}.com`;
    
    baseUrl = baseUrl || defaultBaseUrl;
    const sitemapXml = this.generateSitemap(pages, settings, baseUrl);
    
    // Create blob with pure XML content
    const blob = new Blob([sitemapXml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sitemap.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}

export default SitemapGenerator;
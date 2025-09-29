import React, { useState, useRef, useEffect } from 'react';
import { X, Upload, Globe, Facebook, Twitter, Instagram, Linkedin, MessageCircle, BarChart3, FileText, Download, Eye, Search, Phone, MessageSquare, Headphones, Youtube } from 'lucide-react';
import { useAppSelector } from '@/redux/hooks';
import SitemapGenerator from '@/utils/sitemapGenerator';
import { injectProjectAnalytics } from '@/pages/website-maker/components/playground/shadowDomUtils';
import { inspectShadowDOM } from '@/pages/website-maker/components/playground/analyticsInjection';

interface SiteSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectSettings?: ProjectSettings;
  onSave: (settings: ProjectSettings) => void;
  shadowRoot?: ShadowRoot | null;
}

export interface ProjectSettings {
  siteName?: string;
  favicon?: string;
  sitemap?: string;
  previewDomain?: string;
  seo?: {
    metaDescription?: string;
    keywords?: string;
  };
  socialMedia?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  integrations?: {
    whatsapp?: string;
    telegram?: string;
    messenger?: string;
    livechat?: string;
  };
  formSettings?: {
    formId?: string;
    webhookUrl?: string;
  };
  analytics?: {
    googleAnalytics?: string;
    facebookPixel?: string;
    googleTagManager?: string;
    customCode?: string;
  };
}

const defaultSettings: ProjectSettings = {
  siteName: '',
  seo: {},
  socialMedia: {},
  integrations: {},
  formSettings: {},
  analytics: {},
};

const SiteSettingsModal = ({ isOpen, onClose, projectSettings, onSave, shadowRoot }: SiteSettingsModalProps) => {
  const [settings, setSettings] = useState<ProjectSettings>(() => {
    // Deep clone to ensure object is mutable
    return JSON.parse(JSON.stringify(projectSettings || defaultSettings));
  });
  const [activeTab, setActiveTab] = useState<'general' | 'seo' | 'social' | 'marketing'>('general');
  const [sitemapPreview, setSitemapPreview] = useState<string>('');
  const faviconInputRef = useRef<HTMLInputElement>(null);
  
  // Get pages from Redux store for sitemap generation
  const { pages } = useAppSelector((state) => state.builder);

  // Function to update shadow DOM preview
  const updatePreviewTitle = (siteName?: string) => {
    if (!shadowRoot || !siteName) return;
    let titleElement = shadowRoot.querySelector('#preview-site-title') as HTMLElement;
    if (!titleElement) {
      titleElement = document.createElement('div');
      titleElement.id = 'preview-site-title';
      titleElement.style.cssText = `
        position: fixed; top: 10px; left: 10px; background: rgba(37, 99, 235, 0.9);
        color: white; padding: 6px 10px; border-radius: 6px; font-size: 11px;
        font-family: system-ui, sans-serif; z-index: 10000; pointer-events: none;
        display: flex; align-items: center; gap: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.15);
      `;
      shadowRoot.appendChild(titleElement);
    }
    titleElement.innerHTML = `<span>🌐</span> ${siteName}`;
  };

  const updatePreviewFavicon = (faviconUrl?: string) => {
    // Find shadow DOM the same way as Test Injection
    const shadowHost = document.querySelector('[data-shadow-host]') || 
                      document.querySelector('#shadow-host') ||
                      document.querySelector('.shadow-host');
    
    let targetShadowRoot = null;
    if (!shadowHost || !shadowHost.shadowRoot) {
      // Look for any shadow hosts
      const allElements = document.querySelectorAll('*');
      const shadowHosts = Array.from(allElements).filter(el => el.shadowRoot);
      if (shadowHosts.length > 0) {
        targetShadowRoot = shadowHosts[0].shadowRoot;
      }
    } else {
      targetShadowRoot = shadowHost.shadowRoot;
    }
    
    if (!targetShadowRoot) {
      console.warn('No shadow DOM found for favicon preview');
      return;
    }
    
    // Add favicon to shadow DOM head (for proper website preview)
    let headElement = targetShadowRoot.querySelector('head');
    if (!headElement) {
      headElement = document.createElement('head');
      targetShadowRoot.insertBefore(headElement, targetShadowRoot.firstChild);
    }
    
    // Remove existing favicon links
    const existingFavicons = headElement.querySelectorAll('link[rel*="icon"]');
    existingFavicons.forEach(link => link.remove());
    
    if (faviconUrl) {
      // Add new favicon link to shadow DOM head
      const faviconLink = document.createElement('link');
      faviconLink.rel = 'icon';
      faviconLink.type = 'image/x-icon';
      faviconLink.href = faviconUrl;
      faviconLink.id = 'preview-favicon-link';
      headElement.appendChild(faviconLink);
      
      console.log('Favicon added to shadow DOM head:', faviconUrl);
      console.log('Shadow DOM head now contains:', headElement.innerHTML);
    } else {
      console.log('Favicon removed from shadow DOM head');
    }
  };

  useEffect(() => {
    if (isOpen && projectSettings && shadowRoot) {
      updatePreviewTitle(projectSettings.siteName);
      updatePreviewFavicon(projectSettings.favicon);
    }
  }, [isOpen, projectSettings, shadowRoot]);

  if (!isOpen) return null;

  const handleSave = () => {
    updatePreviewTitle(settings.siteName);
    updatePreviewFavicon(settings.favicon);
    
    // Inject analytics and integrations into shadow DOM immediately
    if (shadowRoot) {
      injectProjectAnalytics(shadowRoot, settings);
    }
    
    onSave(settings);
    onClose();
  };

  const handleFileUpload = (type: 'favicon' | 'sitemap', file: File) => {
    const url = URL.createObjectURL(file);
    setSettings(prev => ({ ...prev, [type]: url }));
    if (type === 'favicon') {
      updatePreviewFavicon(url);
    }
  };

  const updateSettings = (path: string, value: string) => {
    setSettings(prev => {
      // Deep clone to ensure object is mutable
      const newSettings = JSON.parse(JSON.stringify(prev || defaultSettings));
      const keys = path.split('.');
      let current: any = newSettings;
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return newSettings;
    });
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Globe, description: 'Site name, favicon' },
    { id: 'seo', label: 'Sitemap', icon: FileText, description: 'Auto-generated sitemap preview & download' },
    { id: 'social', label: 'Social Media', icon: Facebook, description: 'Social links & sharing' },
    { id: 'marketing', label: 'Marketing & Integrations', icon: BarChart3, description: 'Analytics & chat widgets' },
  ];

  return (
    <div className="fixed inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Site Settings</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-1 min-h-0">
          <div className="w-72 bg-gray-50 border-r border-gray-200 p-4">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full flex items-start space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                      activeTab === tab.id 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'text-gray-700 hover:bg-white hover:shadow-sm'
                    }`}
                  >
                    <IconComponent className={`w-5 h-5 mt-0.5 ${activeTab === tab.id ? 'text-white' : 'text-gray-500'}`} />
                    <div className="flex-1">
                      <div className={`font-medium ${activeTab === tab.id ? 'text-white' : 'text-gray-900'}`}>
                        {tab.label}
                      </div>
                      <div className={`text-xs mt-1 ${activeTab === tab.id ? 'text-blue-100' : 'text-gray-500'}`}>
                        {tab.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex-1 p-6 overflow-y-auto">
            {activeTab === 'general' && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">General Settings</h3>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Site Name</label>
                  <input
                    type="text"
                    value={settings.siteName || ''}
                    onChange={(e) => {
                      updateSettings('siteName', e.target.value);
                      updatePreviewTitle(e.target.value);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter your site name"
                  />
                  <p className="text-xs text-gray-500 mt-1">This will appear in the browser tab title</p>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Favicon</label>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => faviconInputRef.current?.click()}
                      className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Upload Favicon</span>
                    </button>
                    {settings.favicon && (
                      <div className="flex items-center space-x-2">
                        <img src={settings.favicon} alt="Favicon" className="w-6 h-6" />
                        <span className="text-sm text-gray-600">Favicon uploaded</span>
                      </div>
                    )}
                  </div>
                  <input
                    ref={faviconInputRef}
                    type="file"
                    accept=".ico,.png,.jpg,.jpeg"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUpload('favicon', file);
                    }}
                    className="hidden"
                  />
                  <p className="text-xs text-gray-500 mt-1">Upload a .ico, .png, or .jpg file (recommended: 32x32px)</p>
                </div>
              </div>
            )}

            {activeTab === 'social' && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Social Media Links</h3>
                <div className="space-y-4">
                  {[
                    { key: 'facebook', label: 'Facebook', icon: Facebook, placeholder: 'yourpage' },
                    { key: 'twitter', label: 'Twitter', icon: Twitter, placeholder: 'youraccount' },
                    { key: 'instagram', label: 'Instagram', icon: Instagram, placeholder: 'youraccount' },
                    { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, placeholder: 'yourprofile' },
                    { key: 'youtube', label: 'YouTube', icon: Youtube, placeholder: 'yourchannel' },
                    
                  ].map((social) => {
                    const IconComponent = social.icon;
                    return (
                      <div key={social.key} className="flex items-end space-x-2">
                        <div className="flex-1">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <div className="flex items-center space-x-2">
                              <IconComponent className="w-4 h-4" />
                              <span>{social.label}</span>
                            </div>
                          </label>
                          <input
                            type="url"
                            value={settings.socialMedia?.[social.key as keyof typeof settings.socialMedia] || ''}
                            onChange={(e) => updateSettings(`socialMedia.${social.key}`, e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder={social.placeholder}
                          />
                        </div>
                        {settings.socialMedia?.[social.key as keyof typeof settings.socialMedia] && (
                          <button
                            onClick={() => updateSettings(`socialMedia.${social.key}`, '')}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title={`Clear ${social.label} link`}
                          >
                            <X className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'seo' && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Sitemap</h3>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <span className="font-medium text-gray-900">Auto-Generated Sitemap</span>
                    </div>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      {pages?.length || 0} pages
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4">
                    Your sitemap is automatically generated based on your pages and will be available at <code className="bg-gray-200 px-1 rounded">/sitemap.xml</code> when deployed.
                  </p>
                  
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preview Domain (for sitemap URLs)</label>
                    <input
                      type="url"
                      value={settings.previewDomain || `https://${(settings.siteName || 'mywebsite').toLowerCase().replace(/[^a-z0-9]/g, '')}.com`}
                      onChange={(e) => updateSettings('previewDomain', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                      placeholder="https://yoursite.com"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      This domain will be used in the sitemap URLs. Change this to your actual domain when you deploy.
                    </p>
                  </div>
                  
                  {pages && pages.length > 0 && (
                    <div className="mb-4 p-3 bg-blue-50 rounded border border-blue-200">
                      <h5 className="text-sm font-medium text-blue-900 mb-2">Current Pages:</h5>
                      <div className="space-y-1">
                        {pages.map((page, index) => (
                          <div key={index} className="text-xs text-blue-800 flex items-center justify-between">
                            <span>{page.name || `Page ${index + 1}`}</span>
                            <span className="font-mono text-blue-600">{page.path || `/${page.name || 'page'}`}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        console.log('Downloading sitemap for pages:', pages);
                        console.log('Using settings:', settings);
                        const domain = settings.previewDomain || `https://${(settings.siteName || 'mywebsite').toLowerCase().replace(/[^a-z0-9]/g, '')}.com`;
                        SitemapGenerator.downloadSitemap(pages || [], settings, domain);
                      }}
                      className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download XML</span>
                    </button>
                  </div>
                </div>

                
              </div>
            )}

            {activeTab === 'marketing' && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Marketing & Integrations</h3>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-md font-medium text-gray-800 mb-3">Analytics</h4>
                    
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <div className="flex items-center space-x-2">
                          <BarChart3 className="w-4 h-4" />
                          <span>Google Analytics Tracking ID</span>
                        </div>
                      </label>
                      <input
                        type="text"
                        value={settings.analytics?.googleAnalytics || ''}
                        onChange={(e) => updateSettings('analytics.googleAnalytics', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="G-XXXXXXXXXX or UA-XXXXXXXXX-X"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Track website traffic and user behavior
                      </p>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <div className="flex items-center space-x-2">
                          <Facebook className="w-4 h-4" />
                          <span>Facebook Pixel ID</span>
                        </div>
                      </label>
                      <input
                        type="text"
                        value={settings.analytics?.facebookPixel || ''}
                        onChange={(e) => updateSettings('analytics.facebookPixel', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="123456789012345"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Track conversions and create custom audiences
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-md font-medium text-gray-800 mb-3">Additional Tracking</h4>
                    
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Google Tag Manager ID</label>
                      <input
                        type="text"
                        value={settings.analytics?.googleTagManager || ''}
                        onChange={(e) => updateSettings('analytics.googleTagManager', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="GTM-XXXXXXX"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Custom Tracking Code</label>
                      <textarea
                        value={settings.analytics?.customCode || ''}
                        onChange={(e) => updateSettings('analytics.customCode', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        rows={4}
                        placeholder="<!-- Custom tracking scripts -->"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Add custom tracking or marketing scripts
                      </p>
                    </div>
                  </div>
                </div>

                {/* Chat & Support Integrations */}
                <div className="mt-8">
                  <h4 className="text-md font-medium text-gray-800 mb-4">Chat & Support Widgets</h4>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center space-x-2">
                            <MessageCircle className="w-4 h-4" />
                            <span>WhatsApp Number</span>
                          </div>
                        </label>
                        <input
                          type="tel"
                          value={settings.integrations?.whatsapp || ''}
                          onChange={(e) => updateSettings('integrations.whatsapp', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="+1234567890"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Include country code (e.g., +1234567890)
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4" />
                            <span>Telegram Username</span>
                          </div>
                        </label>
                        <input
                          type="text"
                          value={settings.integrations?.telegram || ''}
                          onChange={(e) => updateSettings('integrations.telegram', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="@yourusername"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Enter your Telegram username (with or without @)
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center space-x-2">
                            <MessageSquare className="w-4 h-4" />
                            <span>Facebook Messenger Page ID</span>
                          </div>
                        </label>
                        <input
                          type="text"
                          value={settings.integrations?.messenger || ''}
                          onChange={(e) => updateSettings('integrations.messenger', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="123456789012345"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Your Facebook Page ID for Messenger integration
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center space-x-2">
                            <Headphones className="w-4 h-4" />
                            <span>Live Chat Script</span>
                          </div>
                        </label>
                        <textarea
                          value={settings.integrations?.livechat || ''}
                          onChange={(e) => updateSettings('integrations.livechat', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          rows={3}
                          placeholder="<!-- Paste your live chat script here -->"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Paste your live chat widget script (e.g., Intercom, Zendesk, etc.)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Forms & Data */}
                <div className="mt-8">
                  <h4 className="text-md font-medium text-gray-800 mb-4">Forms & Data Collection</h4>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Webhook URL</label>
                      <input
                        type="url"
                        value={settings.formSettings?.webhookUrl || ''}
                        onChange={(e) => updateSettings('formSettings.webhookUrl', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="https://your-webhook-url.com/endpoint"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Form submissions will be sent to this URL
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
          <button onClick={onClose} className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default SiteSettingsModal;

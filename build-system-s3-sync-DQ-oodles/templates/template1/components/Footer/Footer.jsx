// templates/template1/components/Footer/Footer.jsx
import React, { useState } from 'react';

const Footer = ({ 
  companyInfo = {
    name: { value: "Sweet Treats", style: {} },
    description: { value: "Crafting sweet memories since 2003. Premium handmade candies and chocolates for every occasion.", style: {} },
    logo: { value: "🍭", style: {} }
  },
  // Support for AI response format
  companyName = null,
  description = null,
  isEditMode = false,
  sectionBackground = {
    value: "#1f2937",
    style: {}
  },
  quickLinksTitle = { 
    value: "Links",
    style: {}
  },
  decorativeCandy = {
    value: "🍭🍬🧁",
    style: {}
  },
  contactInfo = {
    address: { value: "123 Sugar Lane, Candy City, CC 12345", style: {} },
    phone: { value: "(555) 123-CANDY", style: {} },
    email: { value: "hello@sweettreats.com", style: {} }
  },
  quickLinks = [
    { value: "About Us", href: "#about", style: {} },
    { value: "Our Products", href: "#projects", style: {} },
    { value: "Reviews", href: "#testimonials", style: {} },
    { value: "Contact", href: "#contact", style: {} }
  ],
  socialLinks = [
    { platform: "Facebook", icon: "📘", href: "#", style: {} },
    { platform: "Instagram", icon: "📷", href: "#", style: {} },
    { platform: "Twitter", icon: "🐦", href: "#", style: {} },
    { platform: "TikTok", icon: "🎵", href: "#", style: {} }
  ],
  newsletter = {
    title: { value: "Newsletter", style: {} },
    description: { value: "Stay updated with our latest news and offers!", style: {} },
    placeholder: { value: "Enter your email", style: {} },
    buttonText: { value: "Subscribe", style: {} }
  },
  copyright = {
    value: "© 2024 Sweet Treats. All rights reserved. Made with ❤️ and lots of sugar!",
    style: {}
  },
  extraStyles = {
    colors: {},
    extraColors: {},
    fonts: { primary: "Arial, sans-serif", secondary: "Georgia, serif" }
  },
  // New props for form submission
  projectId = null,
  apiBaseUrl = null,
  projectSettings = null
}) => {
  // Handle both AI response format and original format
  const resolvedCompanyInfo = {
    name: companyName || companyInfo?.name || { value: "Sweet Treats", style: {} },
    description: description || companyInfo?.description || { value: "Crafting sweet memories since 2003. Premium handmade candies and chocolates for every occasion.", style: {} },
    logo: companyInfo?.logo || { value: "🍭", style: {} }
  };
  
  // Generate social links from project settings
  const generateSocialLinksFromSettings = (settings) => {
    if (!settings?.socialMedia) return null;
    
    const socialLinks = [];
    const socialPlatforms = [
      { key: 'facebook', icon: '📘', name: 'Facebook', baseUrl: 'https://facebook.com/' },
      { key: 'twitter', icon: '🐦', name: 'Twitter', baseUrl: 'https://twitter.com/' },
      { key: 'instagram', icon: '📷', name: 'Instagram', baseUrl: 'https://instagram.com/' },
      { key: 'linkedin', icon: '💼', name: 'LinkedIn', baseUrl: 'https://linkedin.com/in/' },
      { key: 'youtube', icon: '📺', name: 'YouTube', baseUrl: 'https://youtube.com/channel/' }
    ];
    
    socialPlatforms.forEach(platform => {
      const handle = settings.socialMedia[platform.key];
      if (handle) {
        // Generate complete URL from handle
        let url = handle;
        if (!handle.startsWith('http')) {
          // Remove @ if present and add base URL
          const cleanHandle = handle.replace('@', '');
          url = platform.baseUrl + cleanHandle;
        }
        
        socialLinks.push({
          platform: platform.name,
          icon: platform.icon,
          href: url,
          style: {}
        });
      }
    });
    
    return socialLinks.length > 0 ? socialLinks : null;
  };
  
  // Use social links from project settings if available, otherwise use the passed socialLinks prop
  const resolvedSocialLinks = generateSocialLinksFromSettings(projectSettings) || socialLinks;
  // Handle social link clicks to open external links
  const handleSocialLinkClick = (e, href) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (href && href !== '#') {
      // Open external link in new tab
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };



  // Use vanilla JavaScript instead of React hooks for better compatibility
  const handleEmailSubmit = (e) => {
    e.preventDefault();
    console.log("Newsletter form submission initiated.");
    
    const emailInput = e.target.querySelector('input[type="email"]');
    const email = emailInput?.value || '';
    
    // Removed strict email validation - let backend handle it
    if (!projectId || !apiBaseUrl) {
      console.warn("Missing required props:", { projectId, apiBaseUrl });
      showToast('error', 'Form submission not available');
      return;
    }

    // Show loading state with spinner
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalContent = submitButton?.innerHTML;
    if (submitButton) {
      submitButton.innerHTML = `
        <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Subscribing...
      `;
      submitButton.disabled = true;
    }

    // Submit the form
    fetch(`${apiBaseUrl}/v1/form-submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        project_id: projectId,
        email: email,
        form_type: 'newsletter',
        form_data: {
          source: 'footer_newsletter',
          timestamp: new Date().toISOString()
        }
      }),
    })
    .then(response => {
      if (response.ok) {
        // Show success state with checkmark
        if (submitButton) {
          submitButton.innerHTML = `
            <svg class="animate-bounce h-4 w-4 text-white inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Subscribed!
          `;
          submitButton.style.backgroundColor = '#10b981'; // green-500
        }
        
        showToast('success', 'Successfully subscribed to our newsletter!');
        emailInput.value = '';
        
        // Reset button after 3 seconds
        setTimeout(() => {
          if (submitButton) {
            submitButton.innerHTML = originalContent || 'Subscribe';
            submitButton.disabled = false;
            submitButton.style.backgroundColor = ''; // Reset to original color
          }
        }, 3000);
      } else {
        showToast('error', 'Subscription failed. Please try again.');
        // Reset button on error
        if (submitButton) {
          submitButton.innerHTML = originalContent || 'Subscribe';
          submitButton.disabled = false;
        }
      }
    })
    .catch(error => {
      console.error('Form submission error:', error);
      showToast('error', 'Network error. Please try again.');
      // Reset button on error
      if (submitButton) {
        submitButton.innerHTML = originalContent || 'Subscribe';
        submitButton.disabled = false;
      }
    });
  };

  // Helper functions for toast notifications
  const showToast = (type, message) => {
    // Create and dispatch a custom event for toast notifications
    const toastEvent = new CustomEvent('showToast', {
      detail: { type, message }
    });
    window.dispatchEvent(toastEvent);
  };

  return (
    <footer 
      id="footer"
      data-component="Footer" 
      data-element-type='[{"type":"style","index_path":"sectionBackground.style"}]'
      className="text-white relative"
      style={{ 
        fontFamily: extraStyles.fonts.primary,
        backgroundColor: '#1f2937',
        color: '#000000'
      }}
    >
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <h3 
                data-element-type='[{"type":"text","index_path":"companyName.value"},{"type":"style","index_path":"companyName.style"}]'
                className="text-xl sm:text-2xl font-bold text-pink-400"
                style={{
                  color: extraStyles.colors.primary,
                  ...resolvedCompanyInfo?.name?.style || {}
                }}
              >
                {resolvedCompanyInfo?.name?.value || "Sweet Treats"}
              </h3>
            </div>
            
            
            {/* Contact Info */}
            <div className="space-y-2">
              <div className="flex items-center text-gray-300">
                <span className="mr-2">📍</span>
                <span 
                  data-element-type='[{"type":"text","index_path":"contactInfo.address.value"},{"type":"style","index_path":"contactInfo.address.style"}]'
                  style={contactInfo?.address?.style || {}}
                >
                  {contactInfo?.address?.value || "Address"}
                </span>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="mr-2">📞</span>
                <span 
                  data-element-type='[{"type":"text","index_path":"contactInfo.phone.value"},{"type":"style","index_path":"contactInfo.phone.style"}]'
                  style={contactInfo?.phone?.style || {}}
                >
                  {contactInfo?.phone?.value || "Phone"}
                </span>
              </div>
              <div className="flex items-center text-gray-300">
                <span className="mr-2">✉️</span>
                <span 
                  data-element-type='[{"type":"text","index_path":"contactInfo.email.value"},{"type":"style","index_path":"contactInfo.email.style"}]'
                  style={contactInfo?.email?.style || {}}
                >
                  {contactInfo?.email?.value || "Email"}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 
              data-element-type='[{"type":"text","index_path":"quickLinksTitle.value"},{"type":"style","index_path":"quickLinksTitle.style"}]'
              className="text-base sm:text-lg font-semibold mb-3 sm:mb-4"
              style={{
                color: '#fff',
                ...quickLinksTitle?.style || {}
              }}
            >
              {quickLinksTitle?.value || "Links"}
            </h4>
            <ul className="space-y-2">
              {quickLinks && quickLinks.map((link, index) => (
                <li key={`quicklink-${index}-${link?.value || 'item'}-${link?.href || 'link'}`}>
                  <a 
                    href={link.href || "#"} 
                    data-action={link?.action ? JSON.stringify(link.action) : undefined}
                    className="text-gray-300 hover:text-pink-400 transition-colors duration-200 block px-3 py-2 rounded-md hover:bg-gray-700 hover:bg-opacity-30"
                    style={{
                      color: '#fff',
                      ...link.style || {}
                    }}
                  >
                    <span
                      data-element-type={`[{"type":"text","index_path":"quickLinks[${index}].value"},{"type":"style","index_path":"quickLinks[${index}].style"}]`}
                    >
                      {link.value || "Link"}
                    </span>
                  </a>
                </li>
              ))}
              
              {/* Add Quick Link Button - Only visible in edit mode */}
              {typeof window !== 'undefined' && window.__BUILDER_STATE__ && (window.__BUILDER_STATE__.editMode || isEditMode) && (
                <li>
                  <button
                    className="text-gray-400 hover:text-pink-400 transition-colors duration-200 border-2 border-dashed border-gray-600 hover:border-pink-400 rounded-lg p-1 sm:p-2 w-full flex items-center justify-center space-x-1 sm:space-x-2 max-w-full overflow-hidden"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      
                      // Get component index from closest parent
                      const componentElement = e.target.closest('[data-component-index]');
                      if (componentElement) {
                        const componentIndex = parseInt(componentElement.getAttribute('data-component-index') || '', 10);
                        
                        // Dispatch action to add new quick link
                        if (window.__REDUX_DISPATCH__) {
                          const newQuickLink = {
                            value: "New Link",
                            href: "#new-section",
                            style: {}
                          };
                          
                          // Get current component data from the current page
                          const builderState = window.__BUILDER_STATE__;
                          const currentPage = builderState.currentPage;
                          const currentPageData = builderState.pages[currentPage];
                          const component = currentPageData.components[componentIndex];
                          
                          // Use updateSharedComponent instead of setPages for shared components
                          const updatedQuickLinks = [...(component.data.quickLinks || []), newQuickLink];
                          
                          window.__REDUX_DISPATCH__({
                            type: 'builder/updateSharedComponent',
                            payload: {
                              componentId: component.component_id,
                              componentName: component.component?.name,
                              data: {
                                ...component.data,
                                quickLinks: updatedQuickLinks
                              },
                              properties: component.properties,
                              ai_instructions: component.ai_instructions
                            }
                          });
                        }
                      }
                    }}
                    title="Add new link"
                  >
                    <svg 
                      className="w-4 h-4" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M12 4v16m8-8H4" 
                      />
                    </svg>
                    <span className="text-xs sm:text-sm">Add Link</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 
              data-element-type='[{"type":"text","index_path":"newsletter.title.value"},{"type":"style","index_path":"newsletter.title.style"}]'
              className="text-base sm:text-lg font-semibold mb-3 sm:mb-4"
              style={{
                color: '#fff',
                ...newsletter?.title?.style || {}
              }}
            >
              {newsletter?.title?.value || "Newsletter"}
            </h4>
            <p 
              data-element-type='[{"type":"text","index_path":"newsletter.description.value"},{"type":"style","index_path":"newsletter.description.style"}]'
              className="mb-4"
              style={{
                color: '#fff',
                ...newsletter?.description?.style || {}
              }}
            >
              {newsletter?.description?.value || "Newsletter description"}
            </p>
            <form onSubmit={handleEmailSubmit} className="flex flex-col space-y-2">
              <input 
                type="email"
                data-element-type='[{"type":"text","index_path":"newsletter.placeholder.value"},{"type":"style","index_path":"newsletter.placeholder.style"}]'
                placeholder={newsletter?.placeholder?.value || "Enter your email"}
                className="w-full px-3 sm:px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 text-sm sm:text-base"
                required
              />
              <button 
                type="submit"
                data-element-type='[{"type":"text","index_path":"newsletter.buttonText.value"},{"type":"style","index_path":"newsletter.buttonText.style"}]'
                className="w-full sm:w-auto sm:min-w-[120px] bg-pink-600 hover:bg-pink-700 text-white px-3 sm:px-4 py-2 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                style={{
                  backgroundColor: extraStyles.colors.primary,
                  ...newsletter?.buttonText?.style || {}
                }}
              >
                {newsletter?.buttonText?.value || "Subscribe"}
              </button>
            </form>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              {resolvedSocialLinks && resolvedSocialLinks.map((social, index) => (
                <a
                  key={`social-${index}-${social?.platform || "platform"}-${social?.href || "link"}`}
                  href={social.href || "#"}
                  onClick={(e) => handleSocialLinkClick(e, social.href)}
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-200 text-lg sm:text-xl md:text-2xl inline-block p-2 m-1 rounded-lg hover:bg-gray-700 hover:bg-opacity-30 relative"
                  style={social.style || {}}
                  title={social.platform || "Social Media"}
                  data-platform={social.platform}
                  data-social-index={index}
                  data-action={social.action ? JSON.stringify(social.action) : undefined}
                  data-external-link="true"
                >
                  {/* Editable area for the icon */}
                  <span
                    data-element-type={`[{"type":"text","index_path":"socialLinks[${index}].icon"},{"type":"style","index_path":"socialLinks[${index}].style"}]`}
                    className="block p-1 rounded border-2 border-transparent hover:border-blue-300 hover:bg-blue-50 hover:bg-opacity-20 relative z-10"
                  >
                    {social.icon || "🔗"}
                  </span>
                </a>
              ))}
              
            </div>
            <p 
              data-element-type='[{"type":"text","index_path":"copyright.value"},{"type":"style","index_path":"copyright.style"}]'
              className="text-gray-400 text-xs sm:text-sm"
              style={{
                color: '#fff',
                ...copyright?.style || {}
              }}
            >
              {copyright?.value || "Copyright text"}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

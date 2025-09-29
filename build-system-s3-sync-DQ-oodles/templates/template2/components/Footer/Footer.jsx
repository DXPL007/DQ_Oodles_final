// templates/template2/components/Footer/Footer.jsx
import React from 'react';

const Footer = ({ 
  headline = {
    value: "Let's achieve social media",
    style: {}
  },
  highlightedText = {
    value: "excellence",
    style: {}
  },
  emailPlaceholder = {
    value: "Enter Your Email",
    style: {}
  },
  quickLinksTitle = {
    value: "Quick Link",
    style: {}
  },
  servicesTitle = {
    value: "Services",
    style: {}
  },
  supportTitle = {
    value: "Support",
    style: {}
  },
  quickLinks = [
    { value: "Home", href: "#home", style: {},
      action: {
        type: "scroll_to_component",
        name: "Quick Link: Home",
        target: "home",
        options: { smooth: true, offset: -80 }
      }
    },
    { value: "About us", href: "#about", style: {},
      action: {
        type: "scroll_to_component",
        name: "Quick Link: About Us",
        target: "about",
        options: { smooth: true, offset: -80 }
      }
    },
    { value: "Services", href: "#services", style: {},
      action: {
        type: "scroll_to_component",
        name: "Quick Link: Services",
        target: "services",
      options: {
        smooth: true,
        offset: -80
      }
    }
  },
    { value: "Blog", href: "#blog", style: {},
      action: {
        type: "scroll_to_component",
        name: "Quick Link: Blog",
        target: "testimonials",
        options: { smooth: true, offset: -80 }
      }
    }
  ],
  servicesLinks = [
    { value: "Social Media Marketing", href: "#social-media-marketing", style: {},
    action: {
      type: "scroll_to_component",
      name: "Service Link: Social Media Marketing",
      target: "services",
      options: {
        smooth: true,
        offset: -80
      }
    }
  },
    { value: "Hashtag research", href: "#hashtag-research", style: {},
    action: {
      type: "scroll_to_component",
      name: "Service Link: Hashtag Research",
      target: "services",
      options: {
        smooth: true,
        offset: -80
      }
    }
  },
    { value: "Social Media Research", href: "#social-media-research", style: {},
    action: {
      type: "scroll_to_component",
      name: "Service Link: Social Media Research",
      target: "services",
      options: {
        smooth: true,
        offset: -80
      }
    }
  },
    { value: "Social media strategy", href: "#social-media-strategy", style: {},
    action: {
      type: "scroll_to_component",
      name: "Service Link: Social Media Strategy",
      target: "services",
      options: {
        smooth: true,
        offset: -80
      }
    }
  }
  ],
  supportLinks = [
    { value: "Help", href: "#help", style: {},
    action: {
      type: "navigate_to_page",
      name: "Support Link: Help",
      target: "/contact",
      options: {}
    }
  },
    { value: "Privacy Policy", href: "#privacy", style: {},
    action: {
      type: "navigate_to_page",
      name: "Support Link: Privacy Policy",
      target: "/privacy",
      options: {}
    }
  },
    { value: "Term's & Condition", href: "#terms", style: {},
    action: {
      type: "navigate_to_page",
      name: "Support Link: Terms & Condition",
      target: "/terms",
      options: {}
    }
  },
    { value: "Contact Us", href: "#contact", style: {},
    action: {
      type: "navigate_to_page",
      name: "Support Link: Contact Us",
      target: "/contact",
      options: {}
    }
  }
  ],
  brandName = {
    value: "artistic",
    style: {}
  },
  phoneNumber = {
    value: "+123 456 789",
    style: {}
  },
  emailAddress = {
    value: "infodomain@gmail.com",
    style: {}
  },
  socialLinks = [
    { platform: "Facebook", text: "f Facebook", href: "#", style: {},
    action: {
      type: "navigate_to_page",
      name: "Social Link: Facebook",
      target: "https://facebook.com/",
      options: {
        newTab: true,
        noopener: true,
        noreferrer: true
      }
    }
  },
    { platform: "Instagram", text: "Instagram", href: "#", style: {},
    action: {
      type: "navigate_to_page",
      name: "Social Link: Instagram",
      target: "https://instagram.com/",
      options: {
        newTab: true,
        noopener: true,
        noreferrer: true
      }
    }
  },
    { platform: "Twitter", text: "X Twitter", href: "#", style: {},
    action: {
      type: "navigate_to_page",
      name: "Social Link: Twitter",
      target: "https://twitter.com/",
      options: {
        newTab: true,
        noopener: true,
        noreferrer: true
      }
    }
  }
  ],
  copyright = {
    value: "Copyright © 2024 All Rights Reserved.",
    style: {}
  },
  sectionBackground = {
    value: "#000000",
    style: { backgroundColor: "#000000" }
  },
  extraStyles = {
    colors: { 
      primary: "#9EF01A", 
      secondary: "#4ecdc4", 
      background: "#000000", 
      foreground: "#FFFFFF",
      accent: "#9EF01A"
    },
    extraColors: {},
    fonts: { primary: "Inter, sans-serif", secondary: "Georgia, serif" }
  },
  // New props for project settings integration
  projectId = null,
  apiBaseUrl = null,
  projectSettings = null
}) => {
  
  // Social media icon components
  const SocialIcon = ({ platform, size = "w-5 h-5" }) => {
    const iconProps = {
      className: size,
      fill: "currentColor",
      viewBox: "0 0 24 24"
    };

    switch (platform) {
      case "twitter":
        return (
          <svg {...iconProps}>
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        );
      case "facebook":
        return (
          <svg {...iconProps}>
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        );
      case "instagram":
        return (
          <svg {...iconProps}>
            <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987c6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM12.017 21.554c-5.261 0-9.567-4.306-9.567-9.567c0-5.261 4.306-9.567 9.567-9.567c5.261 0 9.567 4.306 9.567 9.567C21.584 17.248 17.278 21.554 12.017 21.554z"/>
            <path d="M16.624 7.364c-2.559 0-4.64 2.081-4.64 4.64s2.081 4.64 4.64 4.64s4.64-2.081 4.64-4.64S19.183 7.364 16.624 7.364zM16.624 14.897c-1.66 0-3.007-1.347-3.007-3.007s1.347-3.007 3.007-3.007s3.007 1.347 3.007 3.007S18.284 14.897 16.624 14.897z"/>
            <circle cx="19.872" cy="6.979" r="1.144"/>
          </svg>
        );
      case "linkedin":
        return (
          <svg {...iconProps}>
            <path d="M20.447 20.452h-3.554v-5.569c0-1.325-.028-3.044-1.854-3.044c-1.858 0-2.14 1.444-2.14 2.953v5.66H9.159V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85c3.601 0 4.267 2.37 4.267 6.064v6.173zM5.005 6.575c-1.625 0-2.673-1.092-2.673-2.433c0-1.35 1.05-2.433 2.677-2.433s2.673 1.083 2.673 2.433c-.004 1.34-1.052 2.433-2.677 2.433zm-.004 13.877h3.558V9H5.001v11.452z"/>
          </svg>
        );
      case "youtube":
        return (
          <svg {...iconProps}>
            <path d="M22.54 6.471a2.82 2.82 0 00-1.99-1.99C18.421 4 12 4 12 4s-6.421 0-8.55.48c-.755.174-1.353.692-1.688 1.41S0 9.07 0 12s.322 2.766.862 3.483c.335.72 1.003 1.238 1.688 1.41C5.579 20 12 20 12 20s6.421 0 8.55-.48c.755-.174 1.353-.692 1.688-1.41S24 14.93 24 12s-.322-2.766-.862-3.483zM9.545 15.565V8.435L15.818 12l-6.273 3.565z"/>
          </svg>
        );
      default:
        return null;
    }
  };
  
  // Generate social links from project settings
  const generateSocialLinksFromSettings = (settings) => {
    if (!settings?.socialMedia) return null;
    
    const socialLinks = [];
    const socialPlatforms = [
      { key: 'facebook', text: 'f Facebook', name: 'Facebook', baseUrl: 'https://facebook.com/' },
      { key: 'twitter', text: 'X Twitter', name: 'Twitter', baseUrl: 'https://twitter.com/' },
      { key: 'instagram', text: 'Instagram', name: 'Instagram', baseUrl: 'https://instagram.com/' },
      { key: 'linkedin', text: 'LinkedIn', name: 'LinkedIn', baseUrl: 'https://linkedin.com/in/' },
      { key: 'youtube', text: 'YouTube', name: 'YouTube', baseUrl: 'https://youtube.com/channel/' },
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
          text: platform.text,
          href: url,
          style: {},
          action: {
            type: "navigate_to_page",
            name: `Social Link: ${platform.name}`,
            target: url,
            options: {
              newTab: true,
              noopener: true,
              noreferrer: true
            }
          }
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
        <svg class="animate-spin h-4 w-4 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
          style="color: ${extraStyles.colors.buttonText || extraStyles.colors.background}"
        >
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
            <svg class="animate-bounce h-4 w-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"
              style="color: ${extraStyles.colors.buttonText || extraStyles.colors.background}"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          `;
          submitButton.style.backgroundColor = extraStyles.colors.primary;
        }
        
        showToast('success', 'Successfully subscribed to our newsletter!');
        emailInput.value = '';
        
        // Reset button after 3 seconds
        setTimeout(() => {
          if (submitButton) {
            submitButton.innerHTML = originalContent || `Subscribe`;
            submitButton.disabled = false;
            submitButton.style.backgroundColor = extraStyles.colors.primary; // Reset to original color
          }
        }, 3000);
      } else {
        showToast('error', 'Subscription failed. Please try again.');
        // Reset button on error
        if (submitButton) {
          submitButton.innerHTML = originalContent || `Subscribe`;
          submitButton.disabled = false;
        }
      }
    })
    .catch(error => {
      console.error('Form submission error:', error);
      showToast('error', 'Network error. Please try again.');
      // Reset button on error
      if (submitButton) {
        submitButton.innerHTML = originalContent || `Subscribe`;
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

  console.log('FOOTER INIT DEBUG:', {
    quickLinksCount: quickLinks?.length,
    quickLinks: quickLinks?.map((link, i) => ({
      index: i,
      value: link.value,
      href: link.href,
      hasAction: !!link.action,
      action: link.action
    }))
  });

  return (
    <footer 
      id="footer"
      data-component="Footer" 
      data-element-type='[{"type":"style","index_path":"sectionBackground.style"}]'
      className="py-20"
      style={{ 
        fontFamily: extraStyles.fonts.primary, 
        backgroundColor: extraStyles.colors.background,
        // ...sectionBackground?.style
      }}
    >
      {/* Mobile responsive styles */}
      <style>{`
        @media (max-width: 767px) {
          .footer-main-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .footer-links-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section */}
        <div className="footer-main-grid grid lg:grid-cols-2 gap-12 mb-16">
          
          {/* Left Side - Email Signup */}
          <div>
            <h2 
              data-element-type='[{"type":"text","index_path":"headline.value"},{"type":"style","index_path":"headline.style"}]'
              className="text-white text-4xl md:text-5xl font-bold leading-tight mb-8"
              style={headline?.style || {}}
            >
              {headline?.value || "Let's achieve social media"}{" "}
              <span 
                style={{ color: extraStyles.colors.primary }}
              >
                {highlightedText?.value || "excellence"}
              </span>
            </h2>
            
            <form onSubmit={handleEmailSubmit} className="flex items-center space-x-3">
              <input 
                type="email"
                data-element-type='[{"type":"text","index_path":"emailPlaceholder.value"},{"type":"style","index_path":"emailPlaceholder.style"}]'
                placeholder={emailPlaceholder?.value || "Enter Your Email"}
                className="flex-1 px-4 py-3 bg-black border border-white rounded-lg text-white focus:outline-none focus:border-lime-500"
                style={{
                  color: extraStyles.colors.foreground,
                  borderColor: extraStyles.colors.foreground,
                  "&::placeholder": {
                    color: extraStyles.colors.foreground
                  },
                  ...emailPlaceholder?.style || {}
                }}
                required
              />
              <button 
                type="submit"
                className="w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200"
                style={{
                  backgroundColor: extraStyles.colors.primary,
                  "&:hover": {
                    backgroundColor: extraStyles.colors.accent
                  }
                }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  style={{ color: extraStyles.colors.buttonText || extraStyles.colors.background }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>

          {/* Right Side - Navigation Links */}
          <div className="footer-links-grid grid grid-cols-3 gap-8">
            
            {/* Quick Link Column */}
            <div>
              <h3 
                data-element-type='[{"type":"text","index_path":"quickLinksTitle.value"},{"type":"style","index_path":"quickLinksTitle.style"}]'
                className="text-white font-bold text-lg mb-6"
                style={quickLinksTitle?.style || {}}
              >
                {quickLinksTitle?.value || "Quick Link"}
              </h3>
              <ul className="space-y-2">
                {quickLinks?.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href || "#"}
                      className="text-white hover:text-lime-500 transition-colors duration-200 block py-1 px-2 -mx-2 rounded hover:bg-lime-500/10"
                      style={link?.style || {}}
                      data-action={link.action ? JSON.stringify(link.action) : undefined}
                      onClick={(e) => {
                        console.log('FOOTER QUICKLINK CLICK DEBUG:', {
                          link: link.value,
                          href: link.href,
                          action: link.action,
                          index: index,
                          event: 'quicklink_click',
                          clickTarget: e.target.tagName
                        });
                      }}
                    >
                      <span
                        data-element-type={`[{"type":"text","index_path":"quickLinks[${index}].value"},{"type":"style","index_path":"quickLinks[${index}].style"}]`}
                      >
                        {link?.value || "Link"}
                      </span>
                    </a>
                  </li>
                )) || []}
              </ul>
              {/* Add Quick Link Button - Only visible in edit mode */}
              {typeof window !== 'undefined' && window.__BUILDER_STATE__ && (window.__BUILDER_STATE__.editMode) && (
                <li>
                  <button
                    className="text-gray-400 hover:text-lime-500 transition-colors duration-200 border-2 border-dashed border-gray-600 hover:border-lime-500 rounded-lg p-1 sm:p-2 w-full flex items-center justify-center space-x-1 sm:space-x-2 max-w-full overflow-hidden mt-2"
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
                            style: {},
                            action: {
                              type: "scroll_to_component",
                              name: "New Quick Link",
                              target: "#new-section",
                              options: {}
                            }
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
            </div>

            {/* Services Column */}
            <div>
              <h3 
                data-element-type='[{"type":"text","index_path":"servicesTitle.value"},{"type":"style","index_path":"servicesTitle.style"}]'
                className="text-white font-bold text-lg mb-6"
                style={servicesTitle?.style || {}}
              >
                {servicesTitle?.value || "Services"}
              </h3>
              <ul className="space-y-2">
                {servicesLinks?.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href || "#"}
                      className="text-white hover:text-lime-500 transition-colors duration-200 block py-1 px-2 -mx-2 rounded hover:bg-lime-500/10"
                      style={link?.style || {}}
                      data-action={link.action ? JSON.stringify(link.action) : undefined}
                    >
                      <span
                        data-element-type={`[{"type":"text","index_path":"servicesLinks[${index}].value"},{"type":"style","index_path":"servicesLinks[${index}].style"}]`}
                      >
                        {link?.value || "Service"}
                      </span>
                    </a>
                  </li>
                )) || []}
              </ul>
            </div>

            {/* Support Column */}
            <div>
              <h3 
                data-element-type='[{"type":"text","index_path":"supportTitle.value"},{"type":"style","index_path":"supportTitle.style"}]'
                className="text-white font-bold text-lg mb-6"
                style={supportTitle?.style || {}}
              >
                {supportTitle?.value || "Support"}
              </h3>
              <ul className="space-y-2">
                {supportLinks?.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href || "#"}
                      className="text-white hover:text-lime-500 transition-colors duration-200 block py-1 px-2 -mx-2 rounded hover:bg-lime-500/10"
                      style={link?.style || {}}
                      data-action={link.action ? JSON.stringify(link.action) : undefined}
                    >
                      <span
                        data-element-type={`[{"type":"text","index_path":"supportLinks[${index}].value"},{"type":"style","index_path":"supportLinks[${index}].style"}]`}
                      >
                        {link?.value || "Support"}
                      </span>
                    </a>
                  </li>
                )) || []}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        {/* <div className="border-t border-gray-800 mb-8"></div> */}

        {/* Card Section */}
        <div 
          className="max-w-3xl mx-auto bg-black border border-gray-700 rounded-2xl p-8 mb-16 flex flex-col lg:flex-row items-center justify-between"
          style={{ 
            backgroundColor: extraStyles.colors.cardBackground || 'rgba(27, 27, 27, 0.8)',
            borderColor: extraStyles.colors.cardBorder || extraStyles.colors.secondary
          }}
        >
          {/* Logo and Brand Name */}
          <div className="flex items-center space-x-3 mb-6 lg:mb-0">
            <div className="border rounded-lg p-3"
              style={{ borderColor: extraStyles.colors.primary }}
            >
              <div className="w-8 h-8 rounded flex items-center justify-center"
                style={{ backgroundColor: extraStyles.colors.primary }}
              >
                <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
            </div>
            <h3 
              data-element-type='[{"type":"text","index_path":"brandName.value"},{"type":"style","index_path":"brandName.style"}]'
              className="text-white font-bold text-lg"
              style={brandName?.style || {}}
            >
              {brandName?.value || "artistic"}
              <span style={{ color: extraStyles.colors.primary }}>.</span>
            </h3>
          </div>

          {/* Phone and Email */}
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke={extraStyles.colors.primary} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              <span 
                data-element-type='[{"type":"text","index_path":"phoneNumber.value"},{"type":"style","index_path":"phoneNumber.style"}]'
                className="text-white text-lg"
                style={phoneNumber?.style || {}}
              >
                {phoneNumber?.value || "+123 456 789"}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke={extraStyles.colors.primary} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <span 
                data-element-type='[{"type":"text","index_path":"emailAddress.value"},{"type":"style","index_path":"emailAddress.style"}]'
                className="text-white text-lg"
                style={emailAddress?.style || {}}
              >
                {emailAddress?.value || "infodomain@gmail.com"}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
          
          {/* Copyright */}
          <p 
            data-element-type='[{"type":"text","index_path":"copyright.value"},{"type":"style","index_path":"copyright.style"}]'
            className="text-sm mt-1"
            style={{
              color: extraStyles.colors.foreground,
              ...copyright?.style || {}
            }}
          >
            {copyright?.value || "Copyright © 2024 All Rights Reserved."}
          </p>

          {/* Social Media Links */}
          <div className="flex space-x-3">
            {resolvedSocialLinks?.map((social, index) => (
              <a
                key={`social-${index}-${social?.platform || "platform"}-${social?.href || "link"}`}
                href={social.href || "#"}
                onClick={(e) => handleSocialLinkClick(e, social.href)}
                data-element-type={`[{"type":"link","index_path":"socialLinks[${index}].text"},{"type":"style","index_path":"socialLinks[${index}].style"}]`}
                className="border rounded-lg px-4 py-2 hover:bg-gray-800 transition-colors duration-200 flex items-center space-x-2"
                style={{
                  backgroundColor: extraStyles.colors.background,
                  borderColor: extraStyles.colors.primary,
                  color: extraStyles.colors.foreground,
                  "&:hover": {
                    backgroundColor: extraStyles.colors.primary,
                    color: extraStyles.colors.background
                  },
                  ...social?.style || {}
                }}
                title={social.platform || "Social Media"}
                data-platform={social.platform}
                data-social-index={index}
                data-action={social.action ? JSON.stringify(social.action) : undefined}
                data-external-link="true"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon platform={social?.platform} />
                <span 
                  className="text-sm font-medium"
                  style={{ color: extraStyles.colors.foreground }}
                  data-element-type={`[{"type":"text","index_path":"socialLinks[${index}].text"},{"type":"style","index_path":"socialLinks[${index}].style"}]`}
                >
                  {social?.text || "Social"}
                </span>
              </a>
            )) || []}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


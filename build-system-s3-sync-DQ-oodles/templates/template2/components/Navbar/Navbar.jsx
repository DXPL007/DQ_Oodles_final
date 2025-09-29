// templates/template2/components/Navbar/Navbar.jsx
import React from "react";

const Navbar = ({
  logo = {
    value: "",
    alt: { value: "Company Logo", style: {} },
    style: {},
    keyword: "professional business logo"
  },
  // brandName = {
  //   value: "artistic",
  //   style: {},
  //   keyword: "brand name"
  // },
  isEditMode = false,
  projectSettings = null,
  navItems = [
    {
      value: "Home",
      href: "#home",
      style: {},
      hasDropdown: true,
      action: {
        type: "scroll_to_component",
        name: "Home Navigation",
        target: "home",
        options: { smooth: true, offset: -80 }
      }
    },
    {
      value: "About us",
      href: "#about",
      style: {},
      action: {
        type: "scroll_to_component",
        name: "About Navigation",
        target: "about",
        options: { smooth: true, offset: -80 }
      }
    },
    {
      value: "Services",
      href: "#services",
      style: {},
      action: {
        type: "scroll_to_component",
        name: "Services Navigation",
        target: "services",
        options: { smooth: true, offset: -80 }
      }
    },
    {
      value: "Pages",
      href: "#pages",
      style: {},
      hasDropdown: true,
      action: {
        type: "scroll_to_component",
        name: "Pages Navigation",
        target: "pages",
        options: { smooth: true, offset: -80 }
      }
    },
    {
      value: "Contact Us",
      href: "#contact",
      style: {},
      action: {
        type: "scroll_to_component",
        name: "Contact Navigation",
        target: "contact",
        options: { smooth: true, offset: -80 }
      }
    }
  ],
  socialLinks = [
    {
      platform: "twitter",
      url: "https://twitter.com/yourcompany",
      style: {},
      keyword: "social media link"
    },
    {
      platform: "facebook",
      url: "https://facebook.com/yourcompany",
      style: {},
      keyword: "social media link"
    },
    {
      platform: "instagram",
      url: "https://instagram.com/yourcompany",
      style: {},
      keyword: "social media link"
    }
  ],
  background = {
    value: "#000000",
    style: { backgroundColor: "#000000" }
  },
  sectionBackground = {
    value: "#000000", 
    style: { backgroundColor: "#000000" }
  },
  extraStyles = {
    colors: {
      primary: "#9EF01A",
      background: "#000000",
      foreground: "#FFFFFF",
      accent: "#9EF01A"
    },
    extraColors: {},
    fonts: { primary: "Inter, sans-serif", secondary: "Georgia, serif" }
  }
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

  // Helper function to check if a nav item is active
  const isNavItemActive = (item) => {
    const currentPath = window.location.pathname + window.location.hash;
    const itemHref = item?.href || "#";
    return currentPath === itemHref;
  };

  // Generate social links from project settings
  const generateSocialLinksFromSettings = (settings) => {
    if (!settings?.socialMedia) return null;
    
    const socialLinks = [];
    const socialPlatforms = [
      { key: 'facebook', platform: 'facebook', name: 'Facebook', baseUrl: 'https://facebook.com/' },
      { key: 'twitter', platform: 'twitter', name: 'Twitter', baseUrl: 'https://twitter.com/' },
      { key: 'instagram', platform: 'instagram', name: 'Instagram', baseUrl: 'https://instagram.com/' },
      { key: 'linkedin', platform: 'linkedin', name: 'LinkedIn', baseUrl: 'https://linkedin.com/in/' },
      { key: 'youtube', platform: 'youtube', name: 'YouTube', baseUrl: 'https://youtube.com/channel/' },
    ];
    
    socialPlatforms.forEach(platformInfo => {
      const handle = settings.socialMedia[platformInfo.key];
      if (handle) {
        // Generate complete URL from handle
        let url = handle;
        if (!handle.startsWith('http')) {
          // Remove @ if present and add base URL
          const cleanHandle = handle.replace('@', '');
          url = platformInfo.baseUrl + cleanHandle;
        }
        
        socialLinks.push({
          platform: platformInfo.platform,
          url: url,
          style: {},
          keyword: "social media link"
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

  console.log('NAVBAR INIT DEBUG:', {
    isEditMode,
    navItemsCount: navItems.length,
    navItems: navItems.map((item, i) => ({
      index: i,
      value: item.value,
      href: item.href,
      hasAction: !!item.action,
      action: item.action
    })),
    builderState: typeof window !== 'undefined' ? window.__BUILDER_STATE__ : null
  });
  
  if (typeof window !== 'undefined' && window.__BUILDER_STATE__) {
    console.log('NAVBAR BUILDER STATE:', window.__BUILDER_STATE__.editMode);
  }
  
  return (
    <nav
      data-component="Navbar"
      data-element-type='[{"type":"style","index_path":"background.style"}]'
      data-component-index="0"
      className="relative w-full transition-all duration-300 py-4"
      style={{
        backgroundColor: extraStyles.colors.background,
        fontFamily: extraStyles.fonts.primary,
        // ...background?.style
      }}
    >
      <style>
        {`
          @media (max-width: 767px) {
            .mobile-menu-container {
              display: flex !important;
            }
            .desktop-menu {
              display: none !important;
            }
          }
          @media (min-width: 768px) {
            .mobile-menu-container {
              display: none !important;
            }
            .desktop-menu {
              display: flex !important;
            }
          }
          
          /* Ensure dropdown appears above all other elements */
          .navbar-dropdown {
            z-index: 9999 !important;
            position: absolute !important;
          }
          
          /* Close dropdowns when clicking outside */
          .dropdown-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 9998;
            background: transparent;
          }
          
          /* Eye icon tooltip - only show on eye icon hover */
          .eye-icon-tooltip .tooltip-content {
            opacity: 0;
            visibility: hidden;
            transform: translateY(4px);
            transition: all 0.2s ease;
            pointer-events: none;
          }
          
          .eye-icon-tooltip:hover .tooltip-content {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
            pointer-events: auto;
          }
        `}
      </style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo/Brand and Navigation - Left side */}
          <div className="flex items-center flex-shrink-0">
            {/* Logo */}
            <div className="mr-12">
              {(() => {
                  // Check if we have a real logo (not placeholder URLs)
                  const hasRealLogo = logo?.value && 
                    logo.value !== "image_url" && 
                    !logo.value.includes("via.placeholder.com");
                  
                  // Check if we're in edit mode
                  const isInEditMode = (typeof window !== 'undefined' && window.__BUILDER_STATE__ && window.__BUILDER_STATE__.editMode) || isEditMode;
                  
                  if (hasRealLogo) {
                    // Show actual logo image (no link needed in Template 2)
                    return (
                      <img
                        data-element-type='[{"type":"image","index_path":"logo.value"},{"type":"style","index_path":"logo.style"}]'
                        src={logo.value}
                        alt={logo?.alt?.value || "Company Logo"}
                        className="h-10 sm:h-12 md:h-12 w-auto object-contain max-w-[120px] sm:max-w-[150px] md:max-w-[180px] min-w-[80px] sm:min-w-[100px] md:min-w-[120px]"
                        style={logo?.style || {}}
                      />
                    );
                  } else if (isInEditMode) {
                    // Show plus icon placeholder in edit mode - NOT wrapped in link
                    return (
                      <button
                        data-element-type='[{"type":"image","index_path":"logo.value"},{"type":"style","index_path":"logo.style"}]'
                        className="flex items-center justify-center h-10 sm:h-12 md:h-12 w-28 sm:w-32 md:w-32 border-2 border-dashed rounded-lg transition-colors duration-200"
                        style={{
                          borderColor: extraStyles.colors.primary,
                          color: extraStyles.colors.primary,
                          backgroundColor: `${extraStyles.colors.primary}1A`, // 10% opacity
                          "&:hover": {
                            borderColor: extraStyles.colors.accent,
                            backgroundColor: `${extraStyles.colors.primary}20`
                          },
                          ...logo?.style || {}
                        }}
                        title="Click to upload logo"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          console.log('Add Logo button clicked - opening image modal');
                          
                          // Get component index from closest parent
                          const componentElement = e.target.closest('[data-component-index]');
                          if (componentElement && window.__REDUX_DISPATCH__) {
                            const componentIndex = parseInt(componentElement.getAttribute('data-component-index') || '', 10);
                            console.log('Opening image source choice modal for component:', componentIndex);
                            
                            window.__REDUX_DISPATCH__({
                              type: 'builder/setImageSourceChoice',
                              payload: {
                                isOpen: true,
                                imagePath: 'logo.value',
                                componentIndex: componentIndex
                              }
                            });
                          }
                        }}
                      >
                        <div className="flex flex-col items-center">
                          <svg 
                            className="w-5 h-5 sm:w-6 sm:h-6 mb-1" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                            style={{ color: extraStyles.colors.primary }}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          <span className="text-xs font-medium" style={{ color: extraStyles.colors.primary }}>Add Logo</span>
                        </div>
                      </button>
                    );
                  } else {
                    // Show 'LOGO' text in preview mode (fallback)
                    return (
                      <div
                        data-element-type='[{"type":"text","index_path":"logo.value"},{"type":"style","index_path":"logo.style"}]'
                        className="text-white text-2xl font-bold"
                        style={{ 
                          fontFamily: extraStyles.fonts.primary,
                          color: extraStyles.colors.foreground || "#FFFFFF",
                          ...logo?.style || {}
                        }}
                      >
                        LOGO
                      </div>
                    );
                  }
                })()} 
            </div>

            {/* Desktop Navigation - Next to Logo */}
            <div className="desktop-menu hidden md:flex">
              <div className="flex items-center space-x-4">
              {/* Show first 6 nav items */}
              {navItems.slice(0, 6).map((item, index) => {
                const isActive = isNavItemActive(item);
                return (
                  <div key={`nav-${index}-${item?.value || 'item'}`} className="relative group">
                    <a
                      href={item?.href || "#"}
                      data-action={item?.action ? JSON.stringify(item.action) : undefined}
                      className="text-white hover:text-lime-500 px-3 py-2 text-base font-medium transition-colors duration-200 flex items-center"
                      style={{
                        color: extraStyles.colors.foreground || "#FFFFFF",
                        fontWeight: "500",
                        ...item?.style || {}
                      }}
                      onClick={(e) => {
                        const isEditMode = typeof window !== 'undefined' && window.__BUILDER_STATE__ && window.__BUILDER_STATE__.editMode;
                        const isClickingText = e.target.tagName === 'SPAN' && e.target.hasAttribute('data-element-type');
                        
                        console.log('NAVBAR MAIN ITEM CLICK DEBUG:', {
                          item: item.value,
                          href: item.href,
                          action: item.action,
                          index: index,
                          event: 'main_nav_click',
                          isEditMode,
                          isClickingText
                        });
                        
                        // If in edit mode, prevent navigation but allow edit handlers to work
                        if (isEditMode) {
                          console.log('NAVBAR MAIN: In edit mode, preventing navigation but allowing edit handlers');
                          e.preventDefault(); // Prevent navigation
                          // Don't stop propagation - let the edit handlers work
                          return;
                        }
                      }}
                    >
                      <span
                        data-element-type={`[{"type":"text","index_path":"navItems[${index}].value"},{"type":"style","index_path":"navItems[${index}].style"}]`}
                      >
                        {item?.value || "Menu Item"}
                      </span>
                      {item?.hasDropdown && (
                        <svg 
                          className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:rotate-180" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      )}
                    </a>
                    
                    {/* Hover underline effect */}
                    <span 
                      className="absolute bottom-0 left-0 w-0 h-0.5 bg-lime-500 group-hover:w-full transition-all duration-300"
                      style={{ backgroundColor: extraStyles.colors.primary || "#9EF01A" }}
                    ></span>
                  </div>
                );
              })}
              
              {/* More dropdown for items after 6 */}
              {navItems.length > 6 && (
                <div className="relative group">
                  <button
                    className="text-white hover:text-lime-500 px-3 py-2 text-base font-medium transition-colors duration-200 relative group flex items-center"
                    style={{ color: extraStyles.colors.foreground || "#FFFFFF" }}
                    onClick={(e) => {
                      console.log('NAVBAR MORE BUTTON CLICK DEBUG:', {
                        event: 'more_button_click',
                        totalNavItems: navItems.length,
                        dropdownItems: navItems.slice(6).map((item, i) => ({
                          index: i + 6,
                          value: item.value,
                          href: item.href,
                          hasAction: !!item.action,
                          action: item.action
                        }))
                      });
                      
                      e.preventDefault();
                      e.stopPropagation();
                      const dropdown = e.currentTarget.nextElementSibling;
                      if (dropdown) {
                        const isHidden = dropdown.classList.contains('hidden');
                        console.log('NAVBAR DROPDOWN STATE:', { isHidden, dropdown });
                        
                        // Close all other dropdowns first
                        document.querySelectorAll('.navbar-dropdown').forEach(d => {
                          if (d !== dropdown) d.classList.add('hidden');
                        });
                        
                        // Toggle current dropdown
                        dropdown.classList.toggle('hidden');
                        
                        // Add click outside handler when opening
                        if (isHidden) {
                          const closeDropdown = (event) => {
                            // Don't close if clicking on editable text in edit mode
                            const isEditMode = typeof window !== 'undefined' && window.__BUILDER_STATE__ && window.__BUILDER_STATE__.editMode;
                            const isClickingEditableText = event.target && event.target.hasAttribute && event.target.hasAttribute('data-element-type');
                            const isClickingInsideDropdown = dropdown && dropdown.contains(event.target);
                            
                            console.log('NAVBAR DROPDOWN: Close handler triggered', {
                              isEditMode,
                              isClickingEditableText,
                              isClickingInsideDropdown,
                              targetTag: event.target?.tagName,
                              targetHasDataElement: event.target?.hasAttribute?.('data-element-type')
                            });
                            
                            // If clicking inside dropdown on editable text in edit mode, don't close
                            if (isClickingInsideDropdown && isEditMode && isClickingEditableText) {
                              console.log('NAVBAR DROPDOWN: Preventing close - editing text inside dropdown');
                              return;
                            }
                            
                            // Close if clicking outside dropdown or outside "More" button
                            if (dropdown && event.target && !dropdown.contains(event.target) && !e.currentTarget.contains(event.target)) {
                              console.log('NAVBAR DROPDOWN: Closing due to outside click');
                              dropdown.classList.add('hidden');
                              document.removeEventListener('click', closeDropdown);
                            }
                          };
                          setTimeout(() => document.addEventListener('click', closeDropdown), 0);
                        }
                      }
                    }}
                    data-no-action="true"
                  >
                    More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    <span 
                      className="absolute bottom-0 left-0 w-0 h-0.5 bg-lime-500 group-hover:w-full transition-all duration-300"
                      style={{ backgroundColor: extraStyles.colors.primary || "#9EF01A" }}
                    ></span>
                  </button>
                  
                  {/* Dropdown menu */}
                  <div className="navbar-dropdown hidden absolute top-full left-0 mt-2 w-48 bg-black/95 backdrop-blur-md rounded-lg shadow-lg border border-gray-800 z-[9999]">
                    <div className="py-2">
                      {navItems.slice(6).map((item, index) => {
                        const isActive = isNavItemActive(item);
                        return (
                          <a
                            key={`nav-dropdown-${index + 6}-${item?.value || 'item'}-${item?.href || 'link'}`}
                            href={item?.href || "#"}
                            data-action={item?.action ? JSON.stringify(item.action) : undefined}
                            className={`text-white hover:text-lime-500 hover:bg-lime-500/10 block px-4 py-2 text-base font-medium transition-colors duration-200 ${isActive ? 'bg-lime-500/20 text-lime-500' : ''}`}
                            style={{
                              color: isActive ? (extraStyles.colors.primary || '#9EF01A') : extraStyles.colors.foreground,
                              ...item?.style || {}
                            }}
                            onClick={(e) => {
                              const isEditMode = typeof window !== 'undefined' && window.__BUILDER_STATE__ && window.__BUILDER_STATE__.editMode;
                              const isClickingText = e.target.tagName === 'SPAN' && e.target.hasAttribute('data-element-type');
                              
                              console.log('NAVBAR DROPDOWN CLICK DEBUG:', {
                                item: item.value,
                                href: item.href,
                                action: item.action,
                                index: index + 6,
                                event: 'dropdown_item_click',
                                target: e.target.tagName,
                                isEditMode,
                                isClickingText
                              });
                              
                              // If in edit mode, prevent navigation but allow edit handlers to work
                              if (isEditMode) {
                                console.log('NAVBAR DROPDOWN: In edit mode, preventing navigation but allowing edit handlers');
                                e.preventDefault(); // Prevent navigation
                                // Don't stop propagation - let the edit handlers work
                                return; // Don't close dropdown
                              }
                              
                              // Close dropdown after click for navigation (only in non-edit mode)
                              const dropdown = e.currentTarget.closest('.navbar-dropdown');
                              if (dropdown) {
                                dropdown.classList.add('hidden');
                              }
                            }}
                          >
                            <span
                              data-element-type={`[{"type":"text","index_path":"navItems[${index + 6}].value"},{"type":"style","index_path":"navItems[${index + 6}].style"}]`}
                              onClick={(e) => {
                                const isEditMode = typeof window !== 'undefined' && window.__BUILDER_STATE__ && window.__BUILDER_STATE__.editMode;
                                if (isEditMode) {
                                  console.log('NAVBAR DROPDOWN SPAN: In edit mode, allowing event to bubble for toolbar');
                                  // Don't stop propagation - let the event reach the edit handlers
                                }
                              }}
                            >
                              {item?.value || "Menu Item"}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
              
              {/* Add Nav Item Button - Only visible in edit mode */}
              {typeof window !== 'undefined' && window.__BUILDER_STATE__ && (window.__BUILDER_STATE__.editMode || isEditMode) && (
                <button
                  className="text-gray-400 hover:text-lime-500 px-3 py-2 text-base font-medium transition-colors duration-200 relative group border-2 border-dashed border-gray-600 hover:border-lime-500 rounded-lg"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    // Get component index from closest parent
                    const componentElement = e.target.closest('[data-component-index]');
                    if (componentElement) {
                      const componentIndex = parseInt(componentElement.getAttribute('data-component-index') || '', 10);
                      
                      // Dispatch action to add new nav item
                      if (window.__REDUX_DISPATCH__) {
                        const newNavItem = {
                          href: "#new-section",
                          value: "New Item",
                          style: { color: extraStyles.colors.foreground }
                        };
                        
                        // Get current component data from the current page
                        const builderState = window.__BUILDER_STATE__;
                        const currentPage = builderState.currentPage;
                        const currentPageData = builderState.pages[currentPage];
                        const component = currentPageData.components[componentIndex];
                        
                        // Use updateSharedComponent instead of setPages for shared components
                        const updatedNavItems = [...(component.data.navItems || []), newNavItem];
                        
                        window.__REDUX_DISPATCH__({
                          type: 'builder/updateSharedComponent',
                          payload: {
                            componentId: component.component_id,
                            componentName: component.component?.name,
                            data: {
                              ...component.data,
                              navItems: updatedNavItems
                            },
                            properties: component.properties,
                            ai_instructions: component.ai_instructions
                          }
                        });
                      }
                    }
                  }}
                  title="Add new navigation item"
                >
                  <span className="flex items-center justify-center">
                    <svg 
                      className="w-5 h-5" 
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
                  </span>
                </button>
              )}
              </div>
            </div>
          </div>

          {/* Social Media Icons - Right side */}
          <div className="hidden md:flex items-center space-x-4 relative">
            {resolvedSocialLinks.map((social, index) => (
              <a
                key={`social-${index}-${social?.platform}`}
                href={social?.url || "#"}
                onClick={(e) => handleSocialLinkClick(e, social?.url)}
                className="transition-colors duration-200 p-2 hover:bg-lime-500/10 rounded-lg"
                style={{
                  color: extraStyles.colors.primary
                }}
                target="_blank"
                rel="noopener noreferrer"
                data-element-type={`[{"type":"link","index_path":"socialLinks[${index}].url"},{"type":"style","index_path":"socialLinks[${index}].style"}]`}
                data-external-link="true"
              >
                <SocialIcon platform={social?.platform} />
              </a>
            ))}
            {((typeof window !== 'undefined' && window.__BUILDER_STATE__ && window.__BUILDER_STATE__.editMode) || isEditMode) && (
            <div className="relative eye-icon-tooltip">
              <svg 
                className="w-5 h-5 text-gray-400 cursor-pointer hover:text-lime-500 transition-colors duration-200"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <div className="tooltip-content absolute right-0 top-full mt-2 w-64 bg-gray-800 text-white text-xs rounded py-2 px-3 shadow-lg z-[9999]">
                Social icons can be added/removed from Site Settings.
              </div>
            </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="mobile-menu-container flex md:hidden relative">
            <button
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-lime-500 hover:bg-lime-500/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-lime-500 transition-colors duration-200"
              aria-label="Toggle menu"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                const menu = e.currentTarget.nextElementSibling;
                if (menu && menu.classList.contains('mobile-menu-dropdown')) {
                  menu.classList.toggle('hidden');
                }
              }}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Mobile Menu Dropdown */}
            <div className="mobile-menu-dropdown hidden absolute right-0 top-full mt-2 w-56 bg-black/95 backdrop-blur-md rounded-lg shadow-lg border border-gray-800 z-50">
              <div className="px-3 pt-3 pb-3 space-y-2">
                {navItems.map((item, index) => {
                  const isActive = isNavItemActive(item); // Add isNavItemActive call
                  return (
                    <a
                      key={`nav-mobile-${index}-${item?.value || 'item'}-${item?.href || 'link'}`}
                      href={item?.href || "#"}
                      data-action={item?.action ? JSON.stringify(item.action) : undefined}
                      className={`text-white hover:text-lime-500 hover:bg-lime-500/10 block px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 flex justify-between items-center ${isActive ? 'bg-lime-500/20 text-lime-500' : ''}`}
                      style={{
                        color: isActive ? (extraStyles.colors.primary || '#9EF01A') : extraStyles.colors.foreground,
                        ...item?.style || {}
                      }}
                      onClick={(e) => {
                        console.log('NAVBAR MOBILE ITEM CLICK DEBUG:', {
                          item: item.value,
                          href: item.href,
                          action: item.action,
                          index: index,
                          event: 'mobile_nav_click'
                        });
                        
                        // Check if this redirects to contact (potential bug)
                        if (item.href === '#contact' || (item.action && item.action.target === 'contact')) {
                          console.warn('NAVBAR MOBILE BUG WARNING: This item redirects to contact!', {
                            itemValue: item.value,
                            href: item.href,
                            action: item.action
                          });
                        }
                        
                        // Close menu when item is clicked
                        const menu = e.currentTarget.closest('.absolute');
                        if (menu) menu.classList.add('hidden');
                      }}
                    >
                      <span
                        data-element-type={`[{"type":"text","index_path":"navItems[${index}].value"},{"type":"style","index_path":"navItems[${index}].style"}]`}
                      >
                        {item?.value || "Menu Item"}
                      </span>
                      {item?.hasDropdown && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      )}
                    </a>
                  );
                })}
                
                {/* Mobile Social Links */}
                <div className="pt-2 mt-2 border-t border-gray-800">
                  <div className="flex justify-center space-x-4 relative">
                    {resolvedSocialLinks.map((social, index) => (
                      <a
                        key={`social-mobile-${index}-${social?.platform}`}
                        href={social?.url || "#"}
                        className="transition-colors duration-200 p-2 hover:bg-lime-500/10 rounded-lg"
                        style={{
                          color: extraStyles.colors.primary,
                          ...social?.style || {}
                        }}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          // Close menu when social link is clicked
                          const menu = e.currentTarget.closest('.absolute');
                          if (menu) menu.classList.add('hidden');
                        }}
                      >
                        <SocialIcon platform={social?.platform} />
                      </a>
                    ))}
                    {((typeof window !== 'undefined' && window.__BUILDER_STATE__ && window.__BUILDER_STATE__.editMode) || isEditMode) && (
                    <div className="relative eye-icon-tooltip">
                      <svg 
                        className="w-5 h-5 text-gray-400 cursor-pointer hover:text-lime-500 transition-colors duration-200"
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      <div className="tooltip-content absolute left-1/2 transform -translate-x-1/2 top-full mt-2 w-56 bg-gray-800 text-white text-xs rounded py-2 px-3 shadow-lg z-[9999] text-center">
                        Social icons can be added/removed from Site Settings.
                      </div>
                    </div>
                    )}
                  </div>
                </div>
                
                {/* Add Nav Item Button for Mobile - Only visible in edit mode */}
                {typeof window !== 'undefined' && window.__BUILDER_STATE__ && (window.__BUILDER_STATE__.editMode || isEditMode) && (
                  <button
                    className="hover:bg-lime-500/10 block px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 border-2 border-dashed w-full"
                    style={{
                      borderColor: extraStyles.colors.primary,
                      color: extraStyles.colors.foreground,
                      "&:hover": {
                        color: extraStyles.colors.primary,
                        borderColor: extraStyles.colors.accent
                      }
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      
                      // Get component index from closest parent
                      const componentElement = e.target.closest('[data-component-index]');
                      if (componentElement) {
                        const componentIndex = parseInt(componentElement.getAttribute('data-component-index') || '', 10);
                        
                        // Dispatch action to add new nav item
                        if (window.__REDUX_DISPATCH__) {
                          const newNavItem = {
                            href: "#new-section",
                            value: "New Item",
                            style: { color: extraStyles.colors.foreground }
                          };
                          
                          // Get current component data from the current page
                          const builderState = window.__BUILDER_STATE__;
                          const currentPage = builderState.currentPage;
                          const currentPageData = builderState.pages[currentPage];
                          const component = currentPageData.components[componentIndex];
                          
                          // Use updateSharedComponent instead of setPages for shared components
                          const updatedNavItems = [...(component.data.navItems || []), newNavItem];
                          
                          window.__REDUX_DISPATCH__({
                            type: 'builder/updateSharedComponent',
                            payload: {
                              componentId: component.component_id,
                              componentName: component.component?.name,
                              data: {
                                ...component.data,
                                navItems: updatedNavItems
                              },
                              properties: component.properties,
                              ai_instructions: component.ai_instructions
                            }
                          });
                        }
                      }
                      
                      // Close menu after adding item
                      const menu = e.currentTarget.closest('.absolute');
                      if (menu) menu.classList.add('hidden');
                    }}
                    title="Add new navigation item"
                  >
                    <span className="flex items-center justify-center">
                      <svg 
                        className="w-4 h-4 mr-2" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                        style={{ color: extraStyles.colors.primary }}
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M12 4v16m8-8H4" 
                        />
                      </svg>
                      Add Nav Item
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

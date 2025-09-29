// templates/template1/components/Navbar/Navbar.jsx
import React from "react";

const Navbar = ({
  logo = {
    value: "",
    alt: { value: "Company Logo", style: {} },
    style: {},
    keyword: "professional business logo"
  },
  isEditMode = false,
  navItems = [
    {
      value: "Home",
      href: "#home",
      style: {},
      action: {
        type: "scroll_to_component",
        name: "Home Navigation",
        target: "home",
        options: { smooth: true, offset: -80 }
      }
    },
    {
      value: "About",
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
      value: "Products",
      href: "#projects",
      style: {},
      action: {
        type: "scroll_to_component",
        name: "Products Navigation",
        target: "projects",
        options: { smooth: true, offset: -80 }
      }
    },
    {
      value: "Reviews",
      href: "#testimonials",
      style: {},
      action: {
        type: "scroll_to_component",
        name: "Reviews Navigation",
        target: "testimonials",
        options: { smooth: true, offset: -80 }
      }
    },
    {
      value: "Contact",
      href: "#footer",
      style: {},
      action: {
        type: "scroll_to_component",
        name: "Contact Navigation",
        target: "footer",
        options: { smooth: true, offset: -80 }
      }
    }
  ],
  ctaButton = {
    value: "Order Now",
    href: "#projects",
    style: {},
    action: {
      type: "scroll_to_component",
      name: "CTA Button Action",
      target: "projects",
      options: {
        smooth: true,
        offset: -80
      }
    }
  },
  background = {
    value: "rgba(255, 255, 255, 0.95)",
    style: {}
  },
  extraStyles = {
    colors: {},
    extraColors: {},
    fonts: { primary: "Arial, sans-serif", secondary: "Georgia, serif" }
  },
  // New props for current page tracking
  currentPage = null,
  pages = [],
  projectId = null,
  apiBaseUrl = null
}) => {
  // Helper function to determine if a nav item is active
  const isNavItemActive = (navItem) => {
    if (currentPage === null || currentPage === undefined || !pages || pages.length === 0) return false;
    
    const currentPageData = pages[currentPage];
    if (!currentPageData) return false;
    
    // Check if the nav item's action targets the current page
    if (navItem.action && navItem.action.type === 'navigate_to_page') {
      // Find the target page by name, slug, or index
      const targetPage = pages.find(page => 
        page.name?.toLowerCase() === navItem.action.target?.toLowerCase() ||
        page.slug === navItem.action.target ||
        page.id === navItem.action.target ||
        page.name?.toLowerCase() === navItem.value?.toLowerCase()
      );
      
      if (targetPage) {
        const targetPageIndex = pages.findIndex(p => p.id === targetPage.id);
        return targetPageIndex === currentPage;
      }
    }
    
    // Check if the nav item's href matches the current page
    if (navItem.href) {
      const currentPageSlug = currentPageData.slug || currentPageData.name?.toLowerCase().replace(/\s+/g, '-');
      const hrefSlug = navItem.href.replace('#', '').replace('/', '');
      
      // Check for exact match or if href contains the current page slug
      if (hrefSlug === currentPageSlug || 
          (currentPageSlug && navItem.href.includes(currentPageSlug)) ||
          (currentPageSlug && currentPageSlug.includes(hrefSlug))) {
        return true;
      }
    }
    
    // Check if nav item value matches current page name (fallback)
    if (navItem.value) {
      const currentPageName = currentPageData.name?.toLowerCase();
      const navItemValue = navItem.value.toLowerCase();
      
      if (currentPageName && navItemValue && 
          (currentPageName.includes(navItemValue) || navItemValue.includes(currentPageName))) {
        return true;
      }
    }
    
    return false;
  };

  // Helper function to get active styles
  const getActiveStyles = (isActive) => {
    if (isActive) {
      return {
        color: extraStyles.colors.primary || '#E91E63',
        fontWeight: '600',
        backgroundColor: 'rgba(233, 30, 99, 0.1)',
        borderRadius: '6px',
        padding: '8px 12px'
      };
    }
    return {};
  };

  return (
    <nav
      data-component="Navbar"
      data-element-type='[{"type":"style","index_path":"background.style"}]'
      className="relative w-full backdrop-blur-md border-b border-gray-200 transition-all duration-300 bg-white shadow-sm"
      style={{
        backgroundColor: background?.value || "rgba(255, 255, 255, 0.95)",
        fontFamily: extraStyles.fonts.primary,
        ...background?.style || {}
      }}
    >
      <style>
        {`
          @media (min-width: 640px) {
            .mobile-menu-container {
              display: none !important;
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
          
          /* Active nav item styles */
          .nav-item-active {
            position: relative;
          }
          
          .nav-item-active::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 50%;
            transform: translateX(-50%);
            width: 6px;
            height: 6px;
            background-color: ${extraStyles.colors.primary || '#E91E63'};
            border-radius: 50%;
            animation: pulse 2s infinite;
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}
      </style>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16">
          {/* Logo - Fixed Left */}
          <div className="flex items-center flex-shrink-0">
{(() => {
                // Check if we have a real logo (not placeholder URLs)
                const hasRealLogo = logo?.value && 
                  logo.value !== "image_url" && 
                  logo.value !== "https://via.placeholder.com/120x40/E6649C/FFFFFF?text=LOGO" &&
                  !logo.value.includes("via.placeholder.com") &&
                  logo.value !== "https://via.placeholder.com/150";
                
                // Check if we're in edit mode
                const isInEditMode = (typeof window !== 'undefined' && window.__BUILDER_STATE__ && window.__BUILDER_STATE__.editMode) || isEditMode;
                
                if (hasRealLogo) {
                  // Show actual logo image wrapped in link
                  return (
                    <a
                      href="#home"
                      className="flex items-center transition-opacity duration-200 hover:opacity-80"
                    >
                      <img
                        data-element-type='[{"type":"image","index_path":"logo.value"},{"type":"style","index_path":"logo.style"}]'
                        src={logo.value}
                        alt={logo?.alt?.value || "Company Logo"}
                        className="h-10 sm:h-12 md:h-12 w-auto object-contain max-w-[120px] sm:max-w-[150px] md:max-w-[180px] min-w-[80px] sm:min-w-[100px] md:min-w-[120px]"
                        style={logo?.style || {}}
                      />
                    </a>
                  );
                } else if (isInEditMode) {
                  // Show plus icon placeholder in edit mode - NOT wrapped in link
                  return (
                    <button
                      data-element-type='[{"type":"image","index_path":"logo.value"},{"type":"style","index_path":"logo.style"}]'
                      className="flex items-center justify-center h-10 sm:h-12 md:h-12 w-28 sm:w-32 md:w-32 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors duration-200 bg-gray-50 hover:bg-gray-100"
                      style={logo?.style || {}}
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
                          className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 mb-1" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span className="text-xs text-gray-500 font-medium">Add Logo</span>
                      </div>
                    </button>
                  );
                } else {
                  // Show text "Logo" placeholder in preview mode wrapped in link
                  return (
                    <a
                      href="#home"
                      className="flex items-center transition-opacity duration-200 hover:opacity-80"
                    >
                      <div
                        data-element-type='[{"type":"image","index_path":"logo.value"},{"type":"style","index_path":"logo.style"}]'
                        className="flex items-center justify-center h-10 sm:h-12 md:h-12 w-28 sm:w-32 md:w-32 bg-gray-100 rounded-lg border border-gray-200"
                        style={logo?.style || {}}
                      >
                        <span className="text-gray-600 font-semibold text-sm sm:text-base md:text-lg">
                          LOGO
                        </span>
                      </div>
                    </a>
                  );
                }
              })()}
          </div>

          {/* Desktop Menu - Centered */}
          <div className="hidden md:flex flex-1 justify-center">
            <div className="flex items-baseline space-x-8">
              {/* Show first 6 nav items */}
              {navItems.slice(0, 6).map((item, index) => {
                const isActive = isNavItemActive(item);
                return (
                  <a
                    key={`nav-${index}-${item?.value || 'item'}-${item?.href || 'link'}`}
                    href={item?.href || "#"}
                    data-action={item?.action ? JSON.stringify(item.action) : undefined}
                    className={`text-gray-700 hover:text-pink-600 px-2 sm:px-3 py-2 text-sm sm:text-base md:text-lg font-medium transition-colors duration-200 relative group ${isActive ? 'nav-item-active' : ''}`}
                    style={{
                      color: isActive ? (extraStyles.colors.primary || '#E91E63') : extraStyles.colors.foreground,
                      ...getActiveStyles(isActive),
                      ...item?.style || {}
                    }}
                  >
                    <span
                      data-element-type={`[{"type":"text","index_path":"navItems[${index}].value"},{"type":"style","index_path":"navItems[${index}].style"}]`}
                    >
                      {item?.value || "Menu Item"}
                    </span>
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-pink-600 transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </a>
                );
              })}
              
              {/* More dropdown for items after 6 */}
              {navItems.length > 6 && (
                <div className="relative group">
                  <button
                    className="text-gray-700 hover:text-pink-600 px-2 sm:px-3 py-2 text-sm sm:text-base md:text-lg font-medium transition-colors duration-200 relative group flex items-center"
                    style={{ color: extraStyles.colors.foreground }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      const dropdown = e.currentTarget.nextElementSibling;
                      if (dropdown) {
                        const isHidden = dropdown.classList.contains('hidden');
                        
                        // Close all other dropdowns first
                        document.querySelectorAll('.navbar-dropdown').forEach(d => {
                          if (d !== dropdown) d.classList.add('hidden');
                        });
                        
                        // Toggle current dropdown
                        dropdown.classList.toggle('hidden');
                        
                        // Add click outside handler when opening
                        if (isHidden) {
                          const closeDropdown = (event) => {
                            if (!dropdown.contains(event.target) && !e.currentTarget.contains(event.target)) {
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
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-pink-600 group-hover:w-full transition-all duration-300"></span>
                  </button>
                  
                  {/* Dropdown menu */}
                  <div className="navbar-dropdown hidden absolute top-full left-0 mt-2 w-48 bg-white/95 backdrop-blur-md rounded-lg shadow-lg border border-white/20 z-[9999]">
                    <div className="py-2">
                      {navItems.slice(6).map((item, index) => {
                        const isActive = isNavItemActive(item);
                        return (
                          <a
                            key={`nav-dropdown-${index + 6}-${item?.value || 'item'}-${item?.href || 'link'}`}
                            href={item?.href || "#"}
                            data-action={item?.action ? JSON.stringify(item.action) : undefined}
                            className={`text-gray-700 hover:text-pink-600 hover:bg-gray-50 block px-4 py-2 text-base font-medium transition-colors duration-200 ${isActive ? 'bg-pink-50 text-pink-600' : ''}`}
                            style={{
                              color: isActive ? (extraStyles.colors.primary || '#E91E63') : extraStyles.colors.foreground,
                              ...getActiveStyles(isActive),
                              ...item.style || {}
                            }}
                          >
                            <span
                              data-element-type={`[{"type":"text","index_path":"navItems[${index + 6}].value"},{"type":"style","index_path":"navItems[${index + 6}].style"}]`}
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
                  className="text-gray-400 hover:text-pink-600 px-2 sm:px-3 py-2 text-sm sm:text-base md:text-lg font-medium transition-colors duration-200 relative group border-2 border-dashed border-gray-300 hover:border-pink-600 rounded-lg"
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
                          style: {}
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

          {/* CTA Button - Fixed Right */}
          <div className="hidden md:flex flex-shrink-0">
            <a
              href={ctaButton?.href || "#"}
              data-action={ctaButton?.action ? JSON.stringify(ctaButton.action) : undefined}
              className="bg-pink-600 hover:bg-pink-700 text-white px-4 sm:px-6 py-2 text-sm sm:text-base md:text-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              style={{
                backgroundColor: extraStyles.colors.primary,
                borderRadius: '8px',
                ...ctaButton?.style || {}
              }}
            >
              <span
                data-element-type='[{"type":"text","index_path":"ctaButton.value"},{"type":"style","index_path":"ctaButton.style"}]'
              >
                {ctaButton?.value || "Order Now"}
              </span>
            </a>
          </div>

          {/* Mobile Menu Button - Takes remaining space and pushes to right */}
          <div className="mobile-menu-container flex flex-1 justify-end relative">
            <button
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-pink-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-pink-500 transition-colors duration-200"
              aria-label="Toggle menu"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                const menu = e.currentTarget.nextElementSibling;
                if (menu) {
                  const isHidden = menu.classList.contains('hidden');
                  
                  // Close all other dropdowns first
                  document.querySelectorAll('.navbar-dropdown').forEach(d => {
                    if (d !== menu) d.classList.add('hidden');
                  });
                  
                  // Toggle current menu
                  menu.classList.toggle('hidden');
                  
                  // Add click outside handler when opening
                  if (isHidden) {
                    const closeMenu = (event) => {
                      if (!menu.contains(event.target) && !e.currentTarget.contains(event.target)) {
                        menu.classList.add('hidden');
                        document.removeEventListener('click', closeMenu);
                      }
                    };
                    setTimeout(() => document.addEventListener('click', closeMenu), 0);
                  }
                }
              }}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Mobile Menu Dropdown */}
            <div className="navbar-dropdown hidden absolute right-0 top-full mt-2 w-56 bg-white/95 backdrop-blur-md rounded-lg shadow-lg border border-white/20 z-[9999]">
              <div className="px-3 pt-3 pb-3 space-y-2">
                {navItems.map((item, index) => {
                  const isActive = isNavItemActive(item);
                  return (
                    <a
                      key={`nav-mobile-${index}-${item?.value || 'item'}-${item?.href || 'link'}`}
                      href={item?.href || "#"}
                      data-action={item?.action ? JSON.stringify(item.action) : undefined}
                      className={`text-gray-700 hover:text-pink-600 hover:bg-gray-50 block px-3 py-2 text-sm sm:text-base font-medium rounded-md transition-colors duration-200 ${isActive ? 'bg-pink-50 text-pink-600' : ''}`}
                      style={{
                        color: isActive ? (extraStyles.colors.primary || '#E91E63') : extraStyles.colors.foreground,
                        ...getActiveStyles(isActive),
                        ...item.style || {}
                      }}
                      onClick={(e) => {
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
                    </a>
                  );
                })}
                
                {/* Add Nav Item Button for Mobile - Only visible in edit mode */}
                {typeof window !== 'undefined' && window.__BUILDER_STATE__ && (window.__BUILDER_STATE__.editMode || isEditMode) && (
                  <button
                    className="text-gray-400 hover:text-pink-600 hover:bg-gray-50 block px-3 py-2 text-sm sm:text-base font-medium rounded-md transition-colors duration-200 border-2 border-dashed border-gray-300 hover:border-pink-600 w-full"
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
                            style: {}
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
                <div className="pt-2 border-t border-gray-200">
                  <a
                    href={ctaButton?.href || "#"}
                    data-action={ctaButton?.action ? JSON.stringify(ctaButton.action) : undefined}
                    className="bg-pink-600 hover:bg-pink-700 text-white block px-3 sm:px-4 py-2 text-sm sm:text-base font-medium text-center transition-colors duration-200 shadow-sm"
                    style={{
                      backgroundColor: extraStyles.colors.primary,
                      borderRadius: '8px',
                      ...ctaButton?.style || {}
                    }}
                    onClick={(e) => {
                      // Close menu when button is clicked
                      const menu = e.currentTarget.closest('.absolute');
                      if (menu) menu.classList.add('hidden');
                    }}
                  >
                    <span
                      data-element-type='[{"type":"text","index_path":"ctaButton.value"},{"type":"style","index_path":"ctaButton.style"}]'
                    >
                      {ctaButton?.value || "Order Now"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

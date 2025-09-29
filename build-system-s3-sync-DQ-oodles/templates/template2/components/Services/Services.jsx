// templates/template2/components/Services/Services.jsx
import React from 'react';

const Services = ({ 
  sectionTitle = {
    value: "SERVICES",
    style: {}
  },
  mainTitle = {
    value: "Our social media",
    style: {}
  },
  highlightedText = {
    value: "services",
    style: {}
  },
  seeAllButton = {
    value: "See All Services",
    style: {},
    action: {
      type: "scroll_to_component",
      name: "See All Services Action",
      target: "testimonials",
      options: { smooth: true, offset: -80 }
    }
  },
  services = [
    {
      icon: {
        value: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
        style: {},
        type: "svg"
      },
      title: {
        value: "Social Media Strategy Development",
        style: {}
      },
      description: {
        value: "We create tailored social media strategies that align with your brand goals and drive meaningful engagement.",
        style: {}
      },
      readMoreText: {
        value: "Read More",
        style: {},
      }
    },
    {
      icon: {
        value: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
        style: {},
        type: "svg"
      },
      title: {
        value: "Social Media Account Management",
        style: {}
      },
      description: {
        value: "We manage your social media accounts across all platforms, ensuring consistent brand voice and engagement.",
        style: {}
      },
      readMoreText: {
        value: "Read More",
        style: {},
      }
    },
    {
      icon: {
        value: "M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2M9 12h6m-6 4h6",
        style: {},
        type: "svg"
      },
      title: {
        value: "Content Creation & Design",
        style: {}
      },
      description: {
        value: "Our creative team produces engaging visual content and copy that resonates with your target audience.",
        style: {}
      },
      readMoreText: {
        value: "Read More",
        style: {},
      }
    },
    {
      icon: {
        value: "M9 19v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6m-4 0V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v10m-6 0h6",
        style: {},
        type: "svg"
      },
      title: {
        value: "Analytics & Performance Tracking",
        style: {}
      },
      description: {
        value: "We provide detailed analytics and insights to measure your social media performance and ROI.",
        style: {}
      },
      readMoreText: {
        value: "Read More",
        style: {},
      }
    }
  ],
  image = {
    value: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: { value: "Social media services", style: {} },
    style: {},
    keyword: "social media services team"
  },
  freeButton = {
    value: "Free",
    style: {}
  },
  quoteText = {
    value: "Let's make something great work together.",
    style: {}
  },
  sectionBackground = {
    value: "#000000",
    style: { backgroundColor: "#000000" }
  },
  fontAwesome = {
    enabled: { value: true, style: {} },
    version: { value: "6.0.0", style: {} },
    libraries: { value: ["fas", "far", "fab"], style: {} }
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
  }
}) => {
  
  // Function to render service icons
  const renderServiceIcon = (iconConfig, index) => {
    if (!iconConfig) return null;
    
    const { value, type, style, library } = iconConfig;
    
    // Handle Font Awesome icons
    if (type === "fontawesome" && fontAwesome.enabled.value) {
      const iconClass = `${library || 'fas'} ${value}`;
      return (
        <i 
          className={iconClass} 
          style={style}
          data-element-type={`[{"type":"icon","index_path":"services[${index}].icon.value"},{"type":"style","index_path":"services[${index}].icon.style"},{"type":"icon_type","index_path":"services[${index}].icon.type"},{"type":"icon_library","index_path":"services[${index}].icon.library"}]`}
        ></i>
      );
    } 
    
    return null;
  };

  return (
    <section 
      id="services"
      data-component="Services" 
      data-element-type='[{"type":"style","index_path":"sectionBackground.style"}]'
      className="py-12 md:py-20"
      style={{ 
        fontFamily: extraStyles.fonts.primary, 
        backgroundColor: extraStyles.colors.background,
        // ...sectionBackground?.style
      }}
    >
      {/* Mobile responsive styles */}
      <style>{`
        @media (max-width: 767px) {
          .services-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          .services-image {
            height: 200px !important;
            margin-bottom: 1.5rem;
          }
          .services-cards {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-16 space-y-4 md:space-y-0">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-4">
            <span 
                className="text-2xl font-bold"
                style={{ color: extraStyles.colors.primary }}
              >
                *
              </span>
              <h2 
                data-element-type='[{"type":"text","index_path":"sectionTitle.value"},{"type":"style","index_path":"sectionTitle.style"}]'
                className="text-white text-sm font-medium tracking-wider uppercase"
                style={sectionTitle.style}
              >
                {sectionTitle.value}
              </h2>
            </div>
            
            <h1 
              data-element-type='[{"type":"text","index_path":"mainTitle.value"},{"type":"style","index_path":"mainTitle.style"}]'
              className="text-white text-4xl md:text-5xl font-bold"
              style={mainTitle.style}
            >
              {mainTitle.value}{" "}
              <span 
                data-element-type='[{"type":"text","index_path":"highlightedText.value"},{"type":"style","index_path":"highlightedText.style"}]'
                style={{ color: extraStyles.colors.primary }}
              >
                {highlightedText.value}
              </span>
            </h1>
          </div>
          
          <div className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <button 
                data-action={seeAllButton?.action ? JSON.stringify(seeAllButton.action) : undefined}
                className="px-6 py-3 rounded-l-full font-medium transition-colors duration-200 hover:opacity-80"
                style={{
                  backgroundColor: extraStyles.colors.primary,
                  color: extraStyles.colors.buttonText || extraStyles.colors.background,
                  ...seeAllButton.style
                }}
                onClick={(e) => {
                  console.log('SERVICES SEE ALL BUTTON CLICK DEBUG:', {
                    button: 'seeAll',
                    value: seeAllButton?.value,
                    action: seeAllButton?.action,
                    event: 'see_all_services_button_click'
                  });
                }}
              >
                <span
                  data-element-type='[{"type":"text","index_path":"seeAllButton.value"},{"type":"style","index_path":"seeAllButton.style"}]'
                >
                  {seeAllButton.value}
                </span>
              </button>
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center -ml-1"
                style={{ backgroundColor: extraStyles.colors.primary }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  style={{ color: extraStyles.colors.buttonText || extraStyles.colors.background }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        {/* Separator Line */}
        <div className="w-full h-px bg-gray-700/50 mb-16"></div>

        {/* Main Content Area */}
        <div className="services-grid grid grid-cols-12 gap-6 items-stretch">
          
          {/* Left Side - Image (narrower) */}
          <div className="col-span-12 lg:col-span-4 relative">
            <div className="services-image relative overflow-hidden rounded-2xl h-full">
              <img
                data-element-type='[{"type":"image","index_path":"image.value"},{"type":"style","index_path":"image.style"}]'
                src={image.value}
                alt={image.alt.value}
                className="w-full h-full object-cover"
                style={{...image.style, minHeight: "600px"}}
              />
            </div>
          </div>

          {/* Right Side - Service Cards (wider) */}
          <div className="col-span-12 lg:col-span-8">
            <div className="services-cards grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 h-full">
              {services.slice(0, 4).map((service, index) => (
                <div 
                  key={index}
                  className="backdrop-blur-sm border border-gray-800 rounded-xl p-5 hover:bg-gray-900/30 transition-all duration-300 group flex flex-col"
                  style={{ 
                    backgroundColor: 'rgba(27, 27, 27, 0.7)',
                    minHeight: "280px"
                  }}
                >
                  <div className="flex flex-col h-full">
                    <div 
                      className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${extraStyles.colors.primary}20` }}
                    >
                      <div style={{ color: extraStyles.colors.primary }}>
                        {renderServiceIcon(service.icon, index)}
                      </div>
                    </div>
                    
                    <div className="flex-1 flex flex-col">
                      <h3 
                        data-element-type={`[{"type":"text","index_path":"services[${index}].title.value"},{"type":"style","index_path":"services[${index}].title.style"}]`}
                        className="text-white text-lg font-semibold mb-3 leading-tight group-hover:text-lime-400 transition-colors duration-200"
                        style={service.title.style}
                      >
                        {service.title.value}
                      </h3>
                      
                      <p 
                        data-element-type={`[{"type":"text","index_path":"services[${index}].description.value"},{"type":"style","index_path":"services[${index}].description.style"}]`}
                        className="text-white text-sm leading-relaxed mb-4 flex-1"
                        style={service.description.style}
                      >
                        {service.description.value}
                      </p>
                      
                      <button 
                        data-action={service.readMoreText?.action ? JSON.stringify(service.readMoreText.action) : undefined}
                        className="text-sm font-medium transition-colors duration-200 flex items-center space-x-1 mt-auto"
                        style={{
                          color: extraStyles.colors.primary,
                          ...service.readMoreText.style
                        }}
                        onClick={(e) => {
                          console.log('SERVICES READ MORE BUTTON CLICK DEBUG:', {
                            button: 'readMore',
                            serviceIndex: index,
                            value: service.readMoreText?.value,
                            action: service.readMoreText?.action,
                            event: 'read_more_service_button_click'
                          });
                        }}
                      >
                        <span
                          data-element-type={`[{"type":"text","index_path":"services[${index}].readMoreText.value"},{"type":"style","index_path":"services[${index}].readMoreText.style"}]`}
                        >
                          {service.readMoreText.value}
                        </span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

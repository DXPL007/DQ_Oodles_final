// templates/template2/components/Howitworks/howitworks.jsx
import React from 'react';

const Howitworks = ({ 
  sectionTitle = {
    value: "HOW IT WORK",
    style: {}
  },
  description = {
    value: "Our step-by-step guide to social success outlines a clear process to elevate your brand. From strategy creation and content development to campaign execution and performance tracking.",
    style: {}
  },
  steps = [
    {
      stepNumber: {
        value: "01",
        style: {}
      },
      title: {
        value: "Understand your goals",
        style: {}
      },
      description: {
        value: "Our expert develop customized social media plan designed to achieve your business goals",
        style: {}
      },
      icon: {
        value: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
        style: {},
        type: "svg"
      },
      hoverImage: {
        value: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
        alt: "Understanding goals process",
        style: {}
      }
    },
    {
      stepNumber: {
        value: "02",
        style: {}
      },
      title: {
        value: "Create A Strategy",
        style: {}
      },
      description: {
        value: "Our expert develop customized social media plan designed to achieve your business goals",
        style: {}
      },
      icon: {
        value: "M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2M9 12h6m-6 4h6",
        style: {},
        type: "svg"
      },
      hoverImage: {
        value: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
        alt: "Strategy creation process",
        style: {}
      }
    },
    {
      stepNumber: {
        value: "03",
        style: {}
      },
      title: {
        value: "Content Creation",
        style: {}
      },
      description: {
        value: "Our expert develop customized social media plan designed to achieve your business goals",
        style: {}
      },
      icon: {
        value: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
        style: {},
        type: "svg"
      },
      hoverImage: {
        value: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
        alt: "Content creation process",
        style: {}
      }
    },
    {
      stepNumber: {
        value: "04",
        style: {}
      },
      title: {
        value: "Campaign Launch",
        style: {}
      },
      description: {
        value: "Our expert develop customized social media plan designed to achieve your business goals",
        style: {}
      },
      icon: {
        value: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
        style: {},
        type: "svg"
      },
      hoverImage: {
        value: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
        alt: "Campaign launch process",
        style: {}
      }
    },
    {
      stepNumber: {
        value: "05",
        style: {}
      },
      title: {
        value: "Performance Tracking",
        style: {}
      },
      description: {
        value: "Monitor and analyze campaign performance with detailed analytics and reporting",
        style: {}
      },
      icon: {
        value: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
        style: {},
        type: "svg"
      },
      hoverImage: {
        value: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
        alt: "Performance tracking analytics",
        style: {}
      }
    }
  ],
  image = {
    value: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=500&h=600&fit=crop",
    alt: { value: "Social media strategy process", style: {} },
    style: {}
  },
  fontAwesome = {
    value: "fas fa-check-circle",
    style: {}
  },
  circularButton = {
    value: "Learn More",
    style: {},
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
      accent: "#9EF01A",
      cardColors: ["rgba(27, 27, 27, 0.7)", "#F8F9FA"], // Default card background and text colors (dark theme values)
    },
    extraColors: {
      cardBorder: "rgba(255, 255, 255, 0.1)" // Added cardBorder to extraColors
    },
    fonts: { primary: "Inter, sans-serif", secondary: "Georgia, serif" }
  }
}) => {
  return (
    <section 
      id="howitworks"
      data-component="Howitworks" 
      data-element-type='[{"type":"style","index_path":"sectionBackground.style"}]'
      className="py-12 md:py-20 relative overflow-hidden"
      style={{ 
        fontFamily: extraStyles.fonts.primary,
        backgroundColor: extraStyles.colors.background,
        // ...sectionBackground?.style
      }}
    >
      

      {/* Mobile responsive styles */}
      <style>{`
        @media (max-width: 767px) {
          .howitworks-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .howitworks-floating-elements {
            display: none !important;
          }
          .howitworks-step {
            text-align: center !important;
          }
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="howitworks-grid grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
          
          {/* Left Side - Content */}
          <div className="space-y-8">
            {/* Section Title */}
            <div className="flex items-center space-x-2">
              <div 
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: extraStyles.colors.primary }}
              ></div>
              <h2 
                data-element-type={`[{"type":"text","index_path":"sectionTitle.value"},{"type":"style","index_path":"sectionTitle.style"},{"type":"color","index_path":"extraStyles.colors.primary"}]`}
                className="text-sm font-semibold uppercase tracking-wider text-white"
                style={{ color: extraStyles.colors.primary, ...sectionTitle?.style }}
              >
                {sectionTitle?.value || "HOW IT WORK"}
              </h2>
            </div>
            {/* Main Title */}
            <div>
              <h1 
                data-element-type={`[{"type":"text","index_path":"description.value"},{"type":"style","index_path":"description.style"},{"type":"color","index_path":"extraStyles.colors.foreground"}]`}
                className="text-4xl md:text-5xl font-bold text-white leading-tight"
                style={{ color: extraStyles.colors.foreground, ...description?.style }}
              >
                Step-by-Step guide to social{" "}
                <span 
                  style={{ color: extraStyles.colors.primary }}
                >
                  success
                </span>
              </h1>
            </div>

            {/* Description */}
            <p 
              data-element-type={`[{"type":"text","index_path":"description.value"},{"type":"style","index_path":"description.style"},{"type":"color","index_path":"extraStyles.colors.foreground"}]`}
              className="text-lg text-white leading-relaxed max-w-lg"
              style={{ color: extraStyles.colors.foreground, ...description?.style }}
            >
              {description?.value || "Our step-by-step guide to social success outlines a clear process to elevate your brand. From strategy creation and content development to campaign execution and performance tracking."}
            </p>
            {/* Circular Text Element */}
            <div className="mt-8">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: extraStyles.colors.primary }}
              >
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right Side - Steps */}
          <div className="space-y-6">
            {steps?.map((step, index) => (
              <div 
                key={index} 
                className={`relative flex items-center p-6 rounded-lg transition-all duration-500 group cursor-pointer overflow-hidden ${
                  index === 2 ? 'how-work-list-item active' : 'how-work-list-item'
                }`}
                style={{
                  // backgroundImage: "url('https://demo.awaikenthemes.com/artistics/social-media-marketing/wp-content/uploads/2025/01/how-work-list-bg.jpg')",
                  // backgroundSize: "cover",
                  // backgroundPosition: "center",
                  // backgroundRepeat: "no-repeat",
                  backgroundColor: index === 2 ? `${extraStyles.colors.primary}20` : (extraStyles.colors.cardColors?.[0] || 'rgba(27, 27, 27, 0.7)'),
                  border: index === 2 ? `2px solid ${extraStyles.colors.primary}` : `2px solid ${(extraStyles.colors.cardColors?.[0] || 'rgba(255, 255, 255, 0.1)')}`,
                  ...(step.style || {})
                }}
              >
                {/* Background overlay */}
                <div className="absolute inset-0 bg-black/60 rounded-lg group-hover:bg-black/40 transition-all duration-500"></div>
                
                {/* Hover Image */}
                {step.hoverImage && (
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 z-5 transform translate-x-full group-hover:translate-x-0">
                    <img 
                      src={step.hoverImage.value}
                      alt={step.hoverImage.alt || "Step illustration"}
                      className="w-full h-full object-cover rounded-lg"
                      style={step.hoverImage.style}
                    />
                    <div className="absolute inset-0 bg-black/50 rounded-lg"></div>
                  </div>
                )}
                
                {/* Content */}
                <div className="relative flex-1 z-10 group-hover:z-20">
                  <h3 
                    data-element-type={`[{"type":"text","index_path":"steps[${index}].title.value"},{"type":"style","index_path":"steps[${index}].title.style"},{"type":"color","index_path":"extraStyles.colors.foreground"}]`}
                    className="text-xl font-semibold text-white mb-3 group-hover:text-white transition-colors duration-300"
                    style={{ 
                      color: index === 2 ? extraStyles.colors.primary : extraStyles.colors.foreground, 
                      ...step.title?.style 
                    }}
                  >
                    {step.title?.value || `Step ${index + 1}`}
                  </h3>
                  
                  <p 
                    data-element-type={`[{"type":"text","index_path":"steps[${index}].description.value"},{"type":"style","index_path":"steps[${index}].description.style"},{"type":"color","index_path":"extraStyles.colors.foreground"}]`}
                    className="text-white leading-relaxed group-hover:text-white transition-colors duration-300"
                    style={{ color: extraStyles.colors.foreground, ...step.description?.style }}
                  >
                    {step.description?.value || `Description for step ${index + 1}`}
                  </p>
                </div>
                
                {/* Step Number */}
                <div 
                  data-element-type={`[{"type":"text","index_path":"steps[${index}].stepNumber.value"},{"type":"style","index_path":"steps[${index}].stepNumber.style"},{"type":"color","index_path":"extraStyles.colors.primary"}]`}
                  className="relative z-10 group-hover:z-20 text-6xl font-bold ml-6 transition-all duration-300"
                  style={{ 
                    color: index === 2 ? extraStyles.colors.primary : 'rgba(255, 255, 255, 0.3)',
                    ...step.stepNumber?.style 
                  }}
                >
                  {step.stepNumber?.value || (index + 1).toString().padStart(2, '0')}
                </div>

                {/* Active indicator dot */}
                {index === 2 && (
                  <div 
                    className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 rounded-full border-4 border-black z-30"
                    style={{ backgroundColor: extraStyles.colors.primary }}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Howitworks;

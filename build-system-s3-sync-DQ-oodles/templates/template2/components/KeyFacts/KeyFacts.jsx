// templates/template2/components/KeyFacts/KeyFacts.jsx
import React from 'react';

const KeyFacts = ({ 
  sectionTitle = {
    value: "KEY FACTS",
    style: {}
  },
  mainTitle = {
    value: "Key facts about our success",
    style: {}
  },
  highlightedText = {
    value: "facts",
    style: {}
  },
  consultationText = {
    value: "Let's talk with us",
    style: {},
  },
  statistics = [
    {
      number: {
        value: "235+",
        style: {}
      },
      description: {
        value: "With over 530 successful SEO projects completed.",
        style: {}
      }
    },
    {
      number: {
        value: "25k+",
        style: {}
      },
      description: {
        value: "With over 530 successful SEO projects completed.",
        style: {}
      }
    },
    {
      number: {
        value: "97%",
        style: {}
      },
      description: {
        value: "With over 530 successful SEO projects completed.",
        style: {}
      }
    },
    {
      number: {
        value: "1.1k+",
        style: {}
      },
      description: {
        value: "With over 530 successful SEO projects completed.",
        style: {}
      }
    }
  ],
  leftImage = {
    value: "https://demo.awaikenthemes.com/artistics/social-media-marketing/wp-content/uploads/2025/01/key-facts-image.jpg",
    alt: { value: "Key facts image", "style": {} },
    style: {}
  },
  sectionBackground = {
    value: "#000000",
    style: {}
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
  
  return (
    <section 
      id="key-facts"
      data-component="KeyFacts" 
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
          .keyfacts-grid {
            grid-template-columns: 1fr !important;
          }
          .keyfacts-image-container {
            display: none !important;
          }
          .keyfacts-stats {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          .keyfacts-stats .stat-item {
            padding: 1rem !important;
          }
          .keyfacts-floating-button {
            display: none !important;
          }
          .keyfacts-content {
            padding: 1.5rem !important;
          }
        }
      `}</style>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Key Facts Card */}
        <div className="bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-3xl overflow-hidden">
          <div className="keyfacts-grid grid lg:grid-cols-[35%_65%] gap-0 items-start">
            
            {/* Left Side - Image */}
            <div className="keyfacts-image-container relative">
              <img
                data-element-type='[{"type":"image","index_path":"leftImage.value"},{"type":"style","index_path":"leftImage.style"}]'
                src={leftImage.value}
                alt={leftImage.alt?.value || "Key facts image"}
                className="w-full h-[600px] object-cover"
                style={leftImage.style}
              />
            </div>

            {/* Right Side - Content */}
            <div className="keyfacts-content space-y-8 p-8 lg:p-12">
              {/* Top Section - Title and Heading */}
              <div className="space-y-6">
                {/* Section Title */}
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: extraStyles.colors.primary }}
                  ></div>
                  <h2 
                    data-element-type='[{"type":"text","index_path":"sectionTitle.value"},{"type":"style","index_path":"sectionTitle.style"}]'
                    className="text-white text-sm font-medium tracking-wider uppercase"
                    style={{ color: extraStyles.colors.primary, ...sectionTitle.style }}
                  >
                    {sectionTitle.value}
                  </h2>
                </div>

                {/* Main Title with Circular Text */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h1 
                      data-element-type='[{"type":"text","index_path":"mainTitle.value"},{"type":"style","index_path":"mainTitle.style"}]'
                      className="text-white text-4xl md:text-5xl font-bold leading-tight"
                      style={mainTitle.style}
                    >
                      Key{" "}
                      <span 
                        data-element-type='[{"type":"text","index_path":"highlightedText.value"},{"type":"style","index_path":"highlightedText.style"}]'
                        style={{ color: extraStyles.colors.primary }}
                      >
                        {highlightedText.value}
                      </span>{" "}
                      about our success
                    </h1>
                  </div>

                  {/* Circular Text Element */}
                  <div className="keyfacts-floating-button relative w-32 h-32 ml-8 flex-shrink-0">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <a 
                        href={consultationText.href || "#"}
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: extraStyles.colors.primary }}
                      >
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Statistics Grid - 2x2 Layout with Separators */}
              <div className="keyfacts-stats grid grid-cols-2 gap-0 mt-8 md:mt-12 relative">
                {/* Vertical Separator */}
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-700 transform -translate-x-1/2"></div>
                {/* Horizontal Separator */}
                <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-700 transform -translate-y-1/2"></div>
                
                {statistics.map((stat, index) => (
                  <div 
                    key={index}
                    className="stat-item text-center space-y-3 p-6 md:p-8"
                  >
                    <div 
                      data-element-type={`[{"type":"text","index_path":"statistics[${index}].number.value"},{"type":"style","index_path":"statistics[${index}].number.style"}]`}
                      className="text-5xl md:text-6xl font-bold"
                      style={{ 
                        color: extraStyles.colors.primary,
                        ...stat.number.style
                      }}
                    >
                      {stat.number.value}
                    </div>
                    <p 
                      data-element-type={`[{"type":"text","index_path":"statistics[${index}].description.value"},{"type":"style","index_path":"statistics[${index}].description.style"}]`}
                      className="text-white text-sm leading-relaxed"
                      style={stat.description.style}
                    >
                      {stat.description.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyFacts;

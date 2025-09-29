// templates/template1/components/About/About.jsx
import React from 'react';

const About = ({ 
  sectionTitle = {
    value: "About Sweet Treats",
    style: {}
  },
  description = {
    value: "For over 20 years, we've been crafting the finest handmade candies using traditional recipes passed down through generations. Every piece is made with love, care, and the finest ingredients.",
    style: {}
  },
  sectionBackground = {
    value: "linear-gradient(to bottom right, #fdf2f8, #faf5ff)",
    style: {}
  },
  features = [
    { 
      icon: { 
        value: "fa-hammer", 
        style: {},
        type: "fontawesome",
        library: "fas"
      }, 
      title: { value: "Handcrafted", style: {} }, 
      description: { value: "Every candy is carefully made by hand using traditional methods", style: {} }
    },
    { 
      icon: { 
        value: "fa-leaf", 
        style: {},
        type: "fontawesome",
        library: "fas"
      }, 
      title: { value: "Natural Ingredients", style: {} }, 
      description: { value: "We use only the finest natural ingredients with no artificial preservatives", style: {} }
    },
    { 
      icon: { 
        value: "fa-heart", 
        style: {},
        type: "fontawesome",
        library: "fas"
      }, 
      title: { value: "Made with Love", style: {} }, 
      description: { value: "Each sweet treat is made with passion and attention to detail", style: {} }
    }
  ],
  image = {
    value: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800&q=80",
    alt: { value: "Candy making process", style: {} },
    style: {}
  },
  fontAwesome = {
    enabled: { value: true, style: {} },
    version: { value: "6.0.0", style: {} },
    libraries: { value: ["fas", "far", "fab"], style: {} }
  },
  extraStyles = {
    colors: { primary: "#ff6b9d", secondary: "#4ecdc4", background: "#ffffff", foreground: "#333333" },
    extraColors: {},
    fonts: { primary: "Arial, sans-serif", secondary: "Georgia, serif" }
  }
}) => {
  // Function to render icons based on type
  const renderIcon = (iconConfig, index) => {
    if (!iconConfig) return null;
    
    const { value, type, library, style } = iconConfig;
    
    // Handle both old emoji format and new Font Awesome format
    if (type === "fontawesome" && fontAwesome.enabled.value) {
      const iconClass = `${library || 'fas'} ${value}`;
      return (
        <i 
          className={iconClass} 
          style={style}
          data-element-type={`[{"type":"icon","index_path":"features[${index}].icon.value"},{"type":"style","index_path":"features[${index}].icon.style"},{"type":"icon_type","index_path":"features[${index}].icon.type"},{"type":"icon_library","index_path":"features[${index}].icon.library"}]`}
        ></i>
      );
    } else {
      // For old emoji format or when Font Awesome is disabled, make emoji clickable for icon picker
      return (
        <span 
          style={style}
          data-element-type={`[{"type":"icon","index_path":"features[${index}].icon.value"},{"type":"style","index_path":"features[${index}].icon.style"},{"type":"icon_type","index_path":"features[${index}].icon.type"},{"type":"icon_library","index_path":"features[${index}].icon.library"}]`}
        >
          {value}
        </span>
      );
    }
  };

  return (
    <section 
      id="about"
      data-component="About" 
      data-element-type='[{"type":"style","index_path":"sectionBackground.style"}]'
      className="py-20"
      style={{ 
        fontFamily: extraStyles.fonts.primary, 
        backgroundColor: extraStyles.colors.background
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 
            data-element-type='[{"type":"text","index_path":"sectionTitle.value"},{"type":"style","index_path":"sectionTitle.style"}]'
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 sm:mb-6"
            style={{
              color: extraStyles.colors.foreground,
              ...sectionTitle.style
            }}
          >
            {sectionTitle.value}
          </h2>
          <p 
            data-element-type='[{"type":"text","index_path":"description.value"},{"type":"style","index_path":"description.style"}]'
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4"
            style={description.style}
          >
            {description.value}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Features */}
          <div className="flex flex-col space-y-6 sm:space-y-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex items-start space-x-3 sm:space-x-4 p-4 sm:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex-1"
                style={{
                  backgroundColor: extraStyles.colors.cardBackground,
                  color: extraStyles.colors.cardText
                }}
              >
                <div className="text-2xl sm:text-3xl md:text-4xl flex-shrink-0">
                  {renderIcon(feature.icon, index)}
                </div>
                <div className="flex flex-col flex-grow">
                  <h3 
                    data-element-type={`[{"type":"text","index_path":"features[${index}].title.value"},{"type":"style","index_path":"features[${index}].title.style"}]`}
                    className="text-lg sm:text-xl font-semibold text-gray-800 mb-2"
                    style={{
                      color: extraStyles.colors.foreground,
                      ...feature.title.style
                    }}
                  >
                    {feature.title.value}
                  </h3>
                  <p 
                    data-element-type={`[{"type":"text","index_path":"features[${index}].description.value"},{"type":"style","index_path":"features[${index}].description.style"}]`}
                    className="text-gray-600 leading-relaxed flex-grow"
                    style={feature.description.style}
                  >
                    {feature.description.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                data-element-type='[{"type":"image","index_path":"image.value"},{"type":"style","index_path":"image.style"}]'
                src={image.value}
                alt={image.alt.value}
                className="w-full h-96 object-cover"
                style={image.style}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent pointer-events-none"></div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 text-6xl animate-spin-slow">🍭</div>
            <div className="absolute -bottom-4 -left-4 text-5xl animate-bounce">🍬</div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin-slow {
            animation: spin-slow 8s linear infinite;
          }
        `}
      </style>
    </section>
  );
};

export default About;
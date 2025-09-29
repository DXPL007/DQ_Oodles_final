// templates/template1/components/Hero/Hero.jsx
import React from 'react';

const Hero = ({ 
  title = {
    value: "Sweet Dreams Come True",
    style: {}
  },
  subtitle = {
    value: "Discover our magical collection of handcrafted candies, chocolates, and treats that bring joy to every moment.",
    style: {}
  },
  ctaButtons = [
    {
      value: "Primary Button Text",
      style: {},
      action: {
        type: "scroll_to_component",
        name: "Primary Button Action",
        target: "projects",
        options: {
          smooth: true,
          offset: -80
        }
      }
    }
  ],
  backgroundImage = {
    value: "https://images.unsplash.com/photo-1550503491-99e23d615de8?w=1200&q=80",
    alt: { value: "Colorful candy background", style: {} },
    style: {}
  },
  extraStyles = {
    colors: {},
    extraColors: {},
    fonts: { primary: "Arial, sans-serif", secondary: "Georgia, serif" }
  }
}) => {
  return (
    <section 
      id="home"
      data-component="Hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ fontFamily: extraStyles.fonts.primary }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          data-element-type='[{"type":"image","index_path":"backgroundImage.value"},{"type":"style","index_path":"backgroundImage.style"}]'
          src={backgroundImage.value}
          alt={backgroundImage.alt.value}
          className="w-full h-full object-cover"
          style={{
            ...backgroundImage.style,
            // Add these properties for better image quality
            imageRendering: 'high-quality',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
          // Add loading optimization
          loading="eager"
          // Add srcSet for responsive images if needed
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-purple-500/20"></div>
      </div>

     

      {/* Content */}
      <div className="relative z-20 w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 
            data-element-type='[{"type":"text","index_path":"title.value"},{"type":"style","index_path":"title.style"}]'
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6"
            style={{
              color: '#ffffff',
              filter: 'drop-shadow(2px 4px 6px black)',
              textShadow: '2px 4px 6px rgba(0,0,0,0.8)',
              ...title.style
            }}
          >
            {title.value}
          </h1>

          <p 
            data-element-type='[{"type":"text","index_path":"subtitle.value"},{"type":"style","index_path":"subtitle.style"}]'
            className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4"
            style={{
              color: 'rgba(255, 255, 255, 0.9)',
              filter: 'drop-shadow(2px 4px 6px black)',
              textShadow: '2px 4px 6px rgba(0,0,0,0.8)',
              ...subtitle.style
            }}
          >
            {subtitle.value}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
            {ctaButtons && Array.isArray(ctaButtons) && ctaButtons.map((button, index) => {
              // Ensure button exists and has required properties
              if (!button) return null;
              
              // Handle the exact required data structure
              const buttonText = button.value || `Button ${index + 1}`;
              const buttonStyle = index === 0 ? "primary" : "secondary"; // First button primary, others secondary
              const buttonStyleObj = button.style || {};
              
              return (
                <button
                  key={index}
                  className={`px-4 sm:px-6 py-2 text-sm sm:text-base md:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center ${
                    buttonStyle === 'primary' 
                      ? 'text-white group' 
                      : 'bg-transparent border-2 border-white text-white hover:bg-white/10'
                  }`}
                  style={{
                    backgroundColor: buttonStyle === 'primary' ? extraStyles.colors.primary : 'transparent',
                    borderRadius: '8px',
                    ...buttonStyleObj
                  }}
                  data-action={button.action ? JSON.stringify(button.action) : undefined}
                >
                  <span
                    data-element-type={`[{"type":"text","index_path":"ctaButtons[${index}].value"},{"type":"style","index_path":"ctaButtons[${index}].style"}]`}
                    style={{
                      fontSize: '1em',
                      fontWeight: 500
                    }}
                  >
                    {buttonText}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      
    </section>
  );
};

export default Hero;
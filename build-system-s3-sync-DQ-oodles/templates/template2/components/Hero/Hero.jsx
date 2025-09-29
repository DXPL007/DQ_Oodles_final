// templates/template2/components/Hero/Hero.jsx
import React from 'react';

const Hero = ({ 
  headline = {
    value: "Grow Your Brand with Powerful",
    style: {}
  },
  highlightedText = {
    value: "Social Media Strategies",
    style: {}
  },
  description = {
    value: "Elevate your online presence, engage your audience, and meaningful results with tailored social media strategies.",
    style: {}
  },
  primaryButton = {
    value: "Get Started",
    style: {},
    action: {
      type: "scroll_to_component",
      name: "Primary Button Action",
      target: "services",
      options: { smooth: true, offset: -80 }
    }
  },
  secondaryButton = {
    value: "Learn More",
    style: {},
    action: {
      type: "scroll_to_component",
      name: "Secondary Button Action",
      target: "about",
      options: { smooth: true, offset: -80 }
    }
  },
  mainImage = {
    value: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=600&q=80",
    alt: { value: "Woman with laptop", style: {} },
    style: {}
  },
  clientCount = {
    value: "2,500 +",
    style: {}
  },
  clientLabel = {
    value: "Satisficed-Client",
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
      accent: "#9EF01A",
      text: "#FFFFFF",
      textSecondary: "#bef264"
    },
    extraColors: {},
    fonts: { primary: "Inter, sans-serif", secondary: "Georgia, serif" }
  }
}) => {
  
  console.log('HERO INIT DEBUG:', {
    primaryButton: {
      value: primaryButton?.value,
      hasAction: !!primaryButton?.action,
      action: primaryButton?.action
    },
    secondaryButton: {
      value: secondaryButton?.value,
      hasAction: !!secondaryButton?.action,
      action: secondaryButton?.action
    }
  });

  return (
    <section 
      id="home"
      data-component="Hero" 
      data-element-type='[{"type":"style","index_path":"sectionBackground.style"}]'
      className="relative min-h-[700px] flex items-center overflow-hidden"
      style={{ 
        fontFamily: extraStyles.fonts.primary,
        backgroundColor: extraStyles.colors.background,
        // ...sectionBackground?.style
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            // backgroundImage: "url('https://res.cloudinary.com/dalzdwsom/image/upload/v1757382904/Screenshot_from_2025-09-09_07-24-50_uqdopr.png')",
            // backgroundSize: "cover",
            // backgroundPosition: "center",
            // backgroundRepeat: "no-repeat"
          }}
        ></div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes floatHorizontal {
          0%, 100% {
            transform: translateX(0px);
          }
          50% {
            transform: translateX(15px);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Add mobile-specific styles */}
        <style>{`
          @media (max-width: 767px) {
            .hero-floating-elements {
              display: none !important;
            }
            .hero-image-container {
              margin-top: 2rem;
              margin-bottom: 2rem;
            }
            .hero-image {
              width: 280px !important;
              height: 280px !important;
            }
            .hero-background-circle {
              width: 300px !important;
              height: 300px !important;
            }
          }
          @media (max-width: 1024px) and (min-width: 768px) {
            .hero-main-image {
              display: none !important;
            }
          }
        `}</style>
        
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          
          {/* Left Section - Text and CTA */}
          <div className="space-y-6 pr-0 lg:pr-8">
            {/* Headline */}
            <div>
              <h1 
                data-element-type='[{"type":"text","index_path":"headline.value"},{"type":"style","index_path":"headline.style"}]'
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white mb-4"
                style={{ 
                  color: headline?.style?.color ? `${headline.style.color} !important` : extraStyles.colors.text,
                  ...headline?.style 
                }}
              >
                {headline?.value || "Grow Your Brand"}
                <br />
                <span className="text-white">with Powerful </span>
                <span 
                  data-element-type='[{"type":"text","index_path":"highlightedText.value"},{"type":"style","index_path":"highlightedText.style"}]'
                  style={{ color: extraStyles.colors.primary, ...highlightedText?.style }}
                >
                  {highlightedText?.value || "Social Media Strategies"}
                </span>
              </h1>
            </div>

            {/* Description */}
            <p 
              data-element-type='[{"type":"text","index_path":"description.value"},{"type":"style","index_path":"description.style"}]'
              className="text-base sm:text-lg leading-relaxed text-white max-w-md"
              style={{ 
                color: description?.style?.color || extraStyles.colors.text,
                ...description?.style 
              }}
            >
              {description?.value || "Elevate your online presence, engage your audience, and meaningful results with tailored social media strategies."}
            </p>

            {/* CTA Buttons */}
            <div className="flex items-center space-x-4 pt-4">
              <button 
                data-element-type='[{"type":"text","index_path":"primaryButton.value"},{"type":"style","index_path":"primaryButton.style"}]'
                data-action={primaryButton?.action ? JSON.stringify(primaryButton.action) : undefined}
                className="px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium transition-all duration-200 hover:opacity-80 flex items-center space-x-2"
                style={{
                  backgroundColor: extraStyles.colors.primary,
                  color: extraStyles.colors.buttonText || extraStyles.colors.background,
                  ...primaryButton?.style
                }}
                onClick={(e) => {
                  console.log('HERO PRIMARY BUTTON CLICK DEBUG:', {
                    button: 'primary',
                    value: primaryButton?.value,
                    action: primaryButton?.action,
                    event: 'primary_button_click'
                  });
                }}
              >
                <span>{primaryButton?.value || "Get Started"}</span>
              </button>
              
              <button 
                data-element-type='[{"type":"text","index_path":"secondaryButton.value"},{"type":"style","index_path":"secondaryButton.style"}]'
                data-action={secondaryButton?.action ? JSON.stringify(secondaryButton.action) : undefined}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-200"
                style={{ backgroundColor: extraStyles.colors.primary, ...secondaryButton?.style }}
                onClick={(e) => {
                  console.log('HERO SECONDARY BUTTON CLICK DEBUG:', {
                    button: 'secondary',
                    value: secondaryButton?.value,
                    action: secondaryButton?.action,
                    event: 'secondary_button_click'
                  });
                }}
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  style={{ color: extraStyles.colors.buttonText || extraStyles.colors.background }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Section - Image and Floating Elements */}
          <div className="relative flex justify-center items-center hero-image-container">
            
            {/* Background Circle */}
            <div 
              className="absolute w-[500px] h-[500px] rounded-full opacity-20 hero-background-circle"
              style={{ 
                background: `radial-gradient(circle, ${extraStyles.colors.primary}20 0%, transparent 70%)`,
                filter: 'blur(50px)'
              }}
            ></div>

            {/* Main Image Container */}
            <div className="relative z-10">
              <img
                data-element-type='[{"type":"image","index_path":"mainImage.value"},{"type":"style","index_path":"mainImage.style"}]'
                src={mainImage.value}
                alt={mainImage.alt.value}
                className="hero-main-image w-[450px] h-[450px] object-cover rounded-full hero-image"
                style={mainImage.style}
              />
            </div>

            {/* Floating Elements - Hidden on mobile */}
            <div className="hero-floating-elements">
              {/* Top Left Icon */}
              <div 
                className="absolute top-12 left-8 w-16 h-16 rounded-full flex items-center justify-center animate-bounce z-20"
                style={{ backgroundColor: extraStyles.colors.primary, animationDelay: '0s', animationDuration: '3s' }}
              >
                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>

              {/* Top Right Icon */}
              <div 
                className="absolute top-24 right-8 w-14 h-14 rounded-full flex items-center justify-center animate-bounce z-20"
                style={{ backgroundColor: extraStyles.colors.primary, animationDelay: '1s', animationDuration: '3s' }}
              >
                <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>

              {/* Bottom Left - Client Stats Card */}
              <div 
                className="absolute bottom-4 left-0 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50 z-20"
                style={{ 
                  backgroundColor: 'rgba(27, 27, 27, 1)',
                  animation: 'floatHorizontal 4s ease-in-out infinite, pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                }}
              >
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: extraStyles.colors.primary }}
                  >
                    <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div 
                      data-element-type='[{"type":"text","index_path":"clientCount.value"},{"type":"style","index_path":"clientCount.style"}]'
                      className="text-xl font-bold text-white"
                      style={clientCount.style}
                    >
                      {clientCount.value}
                    </div>
                    <div 
                      data-element-type='[{"type":"text","index_path":"clientLabel.value"},{"type":"style","index_path":"clientLabel.style"}]'
                      className="text-sm"
                      style={{ 
                        color: clientLabel?.style?.color || extraStyles.colors.textSecondary, 
                        ...clientLabel.style 
                      }}
                    >
                      {clientLabel.value}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

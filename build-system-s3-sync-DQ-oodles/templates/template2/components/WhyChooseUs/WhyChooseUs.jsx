// templates/template2/components/WhyChooseUs/WhyChooseUs.jsx
import React from 'react';

const WhyChooseUs = ({ 
  sectionTitle = {
    value: "WHY CHOOSE US",
    style: {}
  },
  mainTitle = {
    value: "Creative social strategies",
    style: {}
  },
  highlightedText = {
    value: "social",
    style: {}
  },
  contactButton = {
    value: "Contact Us",
    style: {},
    action: {
      type: "scroll_to_component",
      name: "Contact Us Action",
      target: "footer",
      options: { smooth: true, offset: -80 }
    }
  },
  features = [
    {
      title: {
        value: "Tailored Strategies",
        style: {}
      },
      description: {
        value: "We create customized social media strategies that align with your brand's unique goals and values.",
        style: {}
      },
      icon: {
        value: "M14.638 10.8002L9.8713 8.9374L14.6794 7.07455C14.9281 6.99176 15.0939 6.70198 15.0525 6.4536C14.9696 5.91545 14.7209 5.41869 14.4307 4.96332C14.182 4.46656 13.8504 4.0526 13.436 3.68003C13.2287 3.51444 12.9386 3.51444 12.7313 3.68003L8.71072 6.90896L9.53971 1.81718C9.62261 1.5274 9.45681 1.27902 9.20811 1.19623C8.71072 0.989245 8.13043 0.906453 7.59158 0.947849C7.05274 0.906453 6.47245 0.989245 5.97506 1.19623C5.72636 1.27902 5.56056 1.5274 5.64346 1.81718L6.47245 6.90896L2.45189 3.68003C2.24459 3.51444 1.95447 3.51444 1.74717 3.68003C1.33276 4.0526 1.00117 4.46656 0.752469 4.96332C0.462256 5.41869 0.213554 5.91545 0.130762 6.4536C0.0893664 6.70198 0.255166 6.99176 0.503868 7.07455L5.31201 8.9374L0.545349 10.8002C0.296647 10.883 0.130848 11.1728 0.172243 11.4212C0.255035 11.9593 0.503737 12.4561 0.793951 12.9114C1.04265 13.4082 1.37424 13.8222 1.78865 14.1947C1.99595 14.3603 2.28607 14.3603 2.49337 14.1947L6.51393 10.9658L5.68494 16.0576C5.60204 16.3474 5.76784 16.5958 6.01654 16.6786C6.51393 16.8856 7.09422 16.9684 7.63306 16.927C8.1719 16.9684 8.75219 16.8856 9.24958 16.6786C9.49828 16.5958 9.66408 16.3474 9.58118 16.0576L8.75219 10.9658L12.7727 14.1947C12.98 14.3603 13.2701 14.3603 13.4774 14.1947C13.8918 13.8222 14.2234 13.4082 14.4721 12.9114C14.7623 12.4561 15.011 11.9593 15.0938 11.4212C15.1352 11.1728 14.9694 10.883 14.7207 10.8002H14.638Z",
        style: {}
      }
    },
    {
      title: {
        value: "Proven Results",
        style: {}
      },
      description: {
        value: "Our data-driven approach delivers measurable results and ROI for your social media investments.",
        style: {}
      },
      icon: {
        value: "M14.638 10.8002L9.8713 8.9374L14.6794 7.07455C14.9281 6.99176 15.0939 6.70198 15.0525 6.4536C14.9696 5.91545 14.7209 5.41869 14.4307 4.96332C14.182 4.46656 13.8504 4.0526 13.436 3.68003C13.2287 3.51444 12.9386 3.51444 12.7313 3.68003L8.71072 6.90896L9.53971 1.81718C9.62261 1.5274 9.45681 1.27902 9.20811 1.19623C8.71072 0.989245 8.13043 0.906453 7.59158 0.947849C7.05274 0.906453 6.47245 0.989245 5.97506 1.19623C5.72636 1.27902 5.56056 1.5274 5.64346 1.81718L6.47245 6.90896L2.45189 3.68003C2.24459 3.51444 1.95447 3.51444 1.74717 3.68003C1.33276 4.0526 1.00117 4.46656 0.752469 4.96332C0.462256 5.41869 0.213554 5.91545 0.130762 6.4536C0.0893664 6.70198 0.255166 6.99176 0.503868 7.07455L5.31201 8.9374L0.545349 10.8002C0.296647 10.883 0.130848 11.1728 0.172243 11.4212C0.255035 11.9593 0.503737 12.4561 0.793951 12.9114C1.04265 13.4082 1.37424 13.8222 1.78865 14.1947C1.99595 14.3603 2.28607 14.3603 2.49337 14.1947L6.51393 10.9658L5.68494 16.0576C5.60204 16.3474 5.76784 16.5958 6.01654 16.6786C6.51393 16.8856 7.09422 16.9684 7.63306 16.927C8.1719 16.9684 8.75219 16.8856 9.24958 16.6786C9.49828 16.5958 9.66408 16.3474 9.58118 16.0576L8.75219 10.9658L12.7727 14.1947C12.98 14.3603 13.2701 14.3603 13.4774 14.1947C13.8918 13.8222 14.2234 13.4082 14.4721 12.9114C14.7623 12.4561 15.011 11.9593 15.0938 11.4212C15.1352 11.1728 14.9694 10.883 14.7207 10.8002H14.638Z",
        style: {}
      }
    },
    {
      title: {
        value: "Expert Team",
        style: {}
      },
      description: {
        value: "Our experienced professionals stay ahead of trends and platform updates to keep you competitive.",
        style: {}
      },
      icon: {
        value: "M14.638 10.8002L9.8713 8.9374L14.6794 7.07455C14.9281 6.99176 15.0939 6.70198 15.0525 6.4536C14.9696 5.91545 14.7209 5.41869 14.4307 4.96332C14.182 4.46656 13.8504 4.0526 13.436 3.68003C13.2287 3.51444 12.9386 3.51444 12.7313 3.68003L8.71072 6.90896L9.53971 1.81718C9.62261 1.5274 9.45681 1.27902 9.20811 1.19623C8.71072 0.989245 8.13043 0.906453 7.59158 0.947849C7.05274 0.906453 6.47245 0.989245 5.97506 1.19623C5.72636 1.27902 5.56056 1.5274 5.64346 1.81718L6.47245 6.90896L2.45189 3.68003C2.24459 3.51444 1.95447 3.51444 1.74717 3.68003C1.33276 4.0526 1.00117 4.46656 0.752469 4.96332C0.462256 5.41869 0.213554 5.91545 0.130762 6.4536C0.0893664 6.70198 0.255166 6.99176 0.503868 7.07455L5.31201 8.9374L0.545349 10.8002C0.296647 10.883 0.130848 11.1728 0.172243 11.4212C0.255035 11.9593 0.503737 12.4561 0.793951 12.9114C1.04265 13.4082 1.37424 13.8222 1.78865 14.1947C1.99595 14.3603 2.28607 14.3603 2.49337 14.1947L6.51393 10.9658L5.68494 16.0576C5.60204 16.3474 5.76784 16.5958 6.01654 16.6786C6.51393 16.8856 7.09422 16.9684 7.63306 16.927C8.1719 16.9684 8.75219 16.8856 9.24958 16.6786C9.49828 16.5958 9.66408 16.3474 9.58118 16.0576L8.75219 10.9658L12.7727 14.1947C12.98 14.3603 13.2701 14.3603 13.4774 14.1947C13.8918 13.8222 14.2234 13.4082 14.4721 12.9114C14.7623 12.4561 15.011 11.9593 15.0938 11.4212C15.1352 11.1728 14.9694 10.883 14.7207 10.8002H14.638Z",
        style: {}
      }
    },
    {
      title: {
        value: "End-To-End Solutions",
        style: {}
      },
      description: {
        value: "From strategy to execution, we provide comprehensive solutions for all your social media needs.",
        style: {}
      },
      icon: {
        value: "M14.638 10.8002L9.8713 8.9374L14.6794 7.07455C14.9281 6.99176 15.0939 6.70198 15.0525 6.4536C14.9696 5.91545 14.7209 5.41869 14.4307 4.96332C14.182 4.46656 13.8504 4.0526 13.436 3.68003C13.2287 3.51444 12.9386 3.51444 12.7313 3.68003L8.71072 6.90896L9.53971 1.81718C9.62261 1.5274 9.45681 1.27902 9.20811 1.19623C8.71072 0.989245 8.13043 0.906453 7.59158 0.947849C7.05274 0.906453 6.47245 0.989245 5.97506 1.19623C5.72636 1.27902 5.56056 1.5274 5.64346 1.81718L6.47245 6.90896L2.45189 3.68003C2.24459 3.51444 1.95447 3.51444 1.74717 3.68003C1.33276 4.0526 1.00117 4.46656 0.752469 4.96332C0.462256 5.41869 0.213554 5.91545 0.130762 6.4536C0.0893664 6.70198 0.255166 6.99176 0.503868 7.07455L5.31201 8.9374L0.545349 10.8002C0.296647 10.883 0.130848 11.1728 0.172243 11.4212C0.255035 11.9593 0.503737 12.4561 0.793951 12.9114C1.04265 13.4082 1.37424 13.8222 1.78865 14.1947C1.99595 14.3603 2.28607 14.3603 2.49337 14.1947L6.51393 10.9658L5.68494 16.0576C5.60204 16.3474 5.76784 16.5958 6.01654 16.6786C6.51393 16.8856 7.09422 16.9684 7.63306 16.927C8.1719 16.9684 8.75219 16.8856 9.24958 16.6786C9.49828 16.5958 9.66408 16.3474 9.58118 16.0576L8.75219 10.9658L12.7727 14.1947C12.98 14.3603 13.2701 14.3603 13.4774 14.1947C13.8918 13.8222 14.2234 13.4082 14.4721 12.9114C14.7623 12.4561 15.011 11.9593 15.0938 11.4212C15.1352 11.1728 14.9694 10.883 14.7207 10.8002H14.638Z",
        style: {}
      }
    }
  ],
  centerImage = {
    value: "https://demo.awaikenthemes.com/artistics/social-media-marketing/wp-content/uploads/2025/01/why-choose-img.png",
    alt: { value: "Why choose us image", style: {} },
    style: {}
  },
  circleImage = {
    value: "https://demo.awaikenthemes.com/artistics/social-media-marketing/wp-content/uploads/2025/01/why-choose-circle.png",
    alt: { value: "Circle background", style: {} },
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
      id="why-choose-us"
      data-component="WhyChooseUs" 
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
          .whychoose-center-image {
            width: 200px !important;
            height: 200px !important;
            margin: 2rem auto !important;
          }
          .whychoose-features {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section - Title and Button */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 md:mb-16">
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
                {sectionTitle?.value || "WHY CHOOSE US"}
              </h2>
            </div>

            {/* Main Title */}
            <h1 
              data-element-type='[{"type":"text","index_path":"mainTitle.value"},{"type":"style","index_path":"mainTitle.style"}]'
              className="text-white text-4xl md:text-5xl font-bold leading-tight"
              style={mainTitle.style}
            >
              Creative{" "}
              <span 
                data-element-type='[{"type":"text","index_path":"highlightedText.value"},{"type":"style","index_path":"highlightedText.style"}]'
                style={{ color: extraStyles.colors.primary }}
              >
                {highlightedText?.value || "social"}
              </span>{" "}
              strategies
            </h1>
          </div>

          {/* Contact Button */}
          <div className="mt-8 lg:mt-0">
            <button 
              data-action={contactButton?.action ? JSON.stringify(contactButton.action) : undefined}
              className="inline-flex items-center px-6 py-3 border border-gray-600 rounded-lg text-white hover:border-green-500 transition-colors duration-200"
              style={contactButton.style}
              onClick={(e) => {
                console.log('WHYCHOOSEUS CONTACT BUTTON CLICK DEBUG:', {
                  button: 'contact',
                  value: contactButton?.value,
                  action: contactButton?.action,
                  event: 'contact_button_click'
                });
              }}
            >
              <span 
                className="mr-2"
                data-element-type='[{"type":"text","index_path":"contactButton.value"},{"type":"style","index_path":"contactButton.style"}]'
              >
                {contactButton?.value || "Contact Us"}
              </span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 25 25">
                <path d="M16.8569 9.67962L8.24994 18.2866L6.83594 16.8726L15.4419 8.26562H7.85694V6.26562H18.8569V17.2656H16.8569V9.67962Z"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Main Content - 3 Column Layout */}
        <div className="whychoose-features grid lg:grid-cols-3 gap-8 md:gap-12 items-center">
          
          {/* Left Column - Features 1 & 2 */}
          <div className="space-y-8">
            {features.slice(0, 2).map((feature, index) => (
              <div 
                key={index}
                className="flex items-start space-x-4"
              >
                {/* Icon */}
                <div 
                  className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: extraStyles.colors.primary }}
                >
                  <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 16 17">
                    <path d={feature.icon?.value || "M8 2l3.09 6.26L18 9.27l-5 4.87 1.18 6.88L8 17.77l-6.18 3.25L3 14.14-2 9.27l6.91-1.01L8 2z"} />
                  </svg>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 
                    data-element-type={`[{"type":"text","index_path":"features[${index}].title.value"},{"type":"style","index_path":"features[${index}].title.style"}]`}
                    className="text-white text-lg font-semibold mb-2"
                    style={feature.title?.style || {}}
                  >
                    {feature.title?.value || `Feature ${index + 1}`}
                  </h3>
                  <p 
                    data-element-type={`[{"type":"text","index_path":"features[${index}].description.value"},{"type":"style","index_path":"features[${index}].description.style"}]`}
                    className="text-gray-300 text-sm leading-relaxed"
                    style={feature.description?.style || {}}
                  >
                    {feature.description?.value || "Feature description"}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Center Column - Circle Image */}
<div className="relative flex justify-center">
  {/* Circle Background */}
  <div className="relative">
    <img
      data-element-type='[{"type":"image","index_path":"circleImage.value"},{"type":"style","index_path":"circleImage.style"}]'
      src={circleImage.value}
      alt={circleImage.alt?.value || "Circle background"}
      className="w-full max-w-lg rounded-full"   // ⬅️ bigger & ensure it’s circular
      style={circleImage.style}
    />
    
    {/* Center Person Image */}
    <div className="absolute inset-0 flex items-center justify-center">
      <img
        data-element-type='[{"type":"image","index_path":"centerImage.value"},{"type":"style","index_path":"centerImage.style"}]'
        src={centerImage.value}
        alt={centerImage.alt?.value || "Why choose us"}
        className="w-3/4 h-auto object-cover rounded-full"   // ⬅️ crop into a circle
        style={centerImage.style}
      />
    </div>
  </div>
</div>


          {/* Right Column - Features 3 & 4 */}
          <div className="space-y-8">
            {features.slice(2, 4).map((feature, index) => (
              <div 
                key={index + 2}
                className="flex items-start space-x-4"
              >
                {/* Icon */}
                <div 
                  className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: extraStyles.colors.primary }}
                >
                  <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 16 17">
                    <path d={feature.icon?.value || "M8 2l3.09 6.26L18 9.27l-5 4.87 1.18 6.88L8 17.77l-6.18 3.25L3 14.14-2 9.27l6.91-1.01L8 2z"} />
                  </svg>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 
                    data-element-type={`[{"type":"text","index_path":"features[${index + 2}].title.value"},{"type":"style","index_path":"features[${index + 2}].title.style"}]`}
                    className="text-white text-lg font-semibold mb-2"
                    style={feature.title?.style || {}}
                  >
                    {feature.title?.value || `Feature ${index + 3}`}
                  </h3>
                  <p 
                    data-element-type={`[{"type":"text","index_path":"features[${index + 2}].description.value"},{"type":"style","index_path":"features[${index + 2}].description.style"}]`}
                    className="text-gray-300 text-sm leading-relaxed"
                    style={feature.description?.style || {}}
                  >
                    {feature.description?.value || "Feature description"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

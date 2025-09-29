import React from "react";

const About = ({
  sectionTitle = {
    value: "ABOUT US",
    style: {},
  },
  mainTitle = {
    value: "Transforming brands with",
    style: {},
  },
  highlightedText = {
    value: "social media",
    style: {},
  },
  description = {
    value:
      "Revolutionizing Brand Identity Through Creative Social Media Strategies That Drive Engagement, Build Connections, and Deliver Results Empowering Businesses to Stand Out, Reach Their Audience.",
    style: {},
  },
  experienceYears = {
    value: "25+",
    style: {},
  },
  experienceText = {
    value: "Years of experience",
    style: {},
  },
  experienceSubtext = {
    value: "Social media marketing",
    style: {},
  },
  moreAboutButton = {
    value: "More About",
    style: {},
    action: {
      type: "scroll_to_component",
      name: "More About Action",
      target: "services",
      options: { smooth: true, offset: -80 }
    }
  },
  profileName = {
    value: "Sarah Mitchell",
    style: {},
  },
  profileTitle = {
    value: "Marketing Director",
    style: {},
  },
  profileImage = {
    value:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    alt: { value: "Sarah Mitchell", style: {} },
    style: {},
    keyword: "professional business person portrait",
  },
  sectionBackground = {
    value: "#000000",
    style: { backgroundColor: "#000000" },
  },
  image = {
    value:
      "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: { value: "Team collaboration", style: {} },
    keyword: "team collaboration business meeting",
    style: {},
  },
  features,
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
    fonts: {
      primary: "Inter, sans-serif",
      secondary: "Georgia, serif",
    },
  },
}) => {
  // Function to render feature icons
  const renderFeatureIcon = (iconConfig, index) => {
    if (!iconConfig) return null;

    const { value, type, style = {}, viewBox } = iconConfig;

    if (type === "svg") {
      return (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          style={style}
          data-element-type={`[{"type":"icon","index_path":"features[${index}].icon.value"},{"type":"style","index_path":"features[${index}].icon.style"},{"type":"icon_type","index_path":"features[${index}].icon.type"}]`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={value}
          />
        </svg>
      );
    }

    if (type === "custom-svg") {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox={viewBox || "0 0 40 40"}
          fill="none"
          style={style}
          data-element-type={`[{"type":"icon","index_path":"features[${index}].icon.value"},{"type":"style","index_path":"features[${index}].icon.style"},{"type":"icon_type","index_path":"features[${index}].icon.type"}]`}
        >
          {value.split(' M').map((pathData, pathIndex) => {
            if (!pathData.trim()) return null;
            const d = pathIndex === 0 ? pathData : `M${pathData}`;
            return (
              <path
                key={pathIndex}
                d={d}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            );
          })}
        </svg>
      );
    }

    if (type === "fontawesome") {
      const iconClass = `${iconConfig.library || 'fas'} ${value}`;
      return (
        <i
          className={iconClass}
          style={style}
          data-element-type={`[{"type":"icon","index_path":"features[${index}].icon.value"},{"type":"style","index_path":"features[${index}].icon.style"},{"type":"icon_type","index_path":"features[${index}].icon.type"},{"type":"icon_library","index_path":"features[${index}].icon.library"}]`}
        ></i>
      );
    }

    return null;
  };

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translate3d(0, 40px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
      <section
        id="about"
        data-component="About"
        data-element-type='[{"type":"style","index_path":"sectionBackground.style"}]'
        className="py-12 md:py-20"
        style={{
          fontFamily: extraStyles.fonts.primary,
          backgroundColor: extraStyles.colors.background,
          // ...sectionBackground?.style,
        }}
      >
      {/* Mobile responsive styles */}
      <style>{`
        @media (max-width: 767px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .about-image {
            height: 300px !important;
          }
          .about-floating-card {
            display: none !important;
          }
          .about-features {
            flex-direction: column !important;
            gap: 1rem !important;
          }
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="about-grid grid lg:grid-cols-2 gap-8 md:gap-12 items-start relative">
          {/* Left Side - Image */}
          <div className="space-y-8">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                data-element-type='[{"type":"image","index_path":"image.value"},{"type":"style","index_path":"image.style"}]'
                src={image.value}
                alt={image.alt.value}
                className="about-image w-full h-[500px] object-cover"
                style={image.style}
              />
            </div>

            {/* Experience Badge - Below Image */}
            <div className="flex items-center space-x-6 gap-2">
              <div
                className="text-6xl font-bold"
                style={{ color: extraStyles.colors.primary }}
                data-element-type='[{"type":"text","index_path":"experienceYears.value"},{"type":"style","index_path":"experienceYears.style"}]'
              >
                {experienceYears.value}
              </div>
              <div>
                <div
                  className="text-xl font-semibold"
                  style={{ color: extraStyles.colors.text }}
                  data-element-type='[{"type":"text","index_path":"experienceText.value"},{"type":"style","index_path":"experienceText.style"}]'
                >
                  {experienceText.value}
                </div>
                <div
                  className="text-base"
                style={{ color: extraStyles.colors.textSecondary }}
                  data-element-type='[{"type":"text","index_path":"experienceSubtext.value"},{"type":"style","index_path":"experienceSubtext.style"}]'
                >
                  {experienceSubtext.value}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="relative">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(158,240,26,0.15),transparent_60%)]"></div>

            {/* Section Title */}
            <div className="flex items-center space-x-3 mb-4">
              <span
                className="text-2xl font-bold"
                style={{ color: extraStyles.colors.primary }}
              >
                *
              </span>
              <h2
                data-element-type='[{"type":"text","index_path":"sectionTitle.value"},{"type":"style","index_path":"sectionTitle.style"}]'
                className="text-sm font-medium tracking-wider uppercase"
                style={{ color: extraStyles.colors.text, ...sectionTitle.style }}
              >
                {sectionTitle.value}
              </h2>
            </div>

            {/* Main Title */}
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-bold leading-tight" style={{ color: extraStyles.colors.text }}>
                <span
                  data-element-type='[{"type":"text","index_path":"mainTitle.value"},{"type":"style","index_path":"mainTitle.style"}]'
                  style={{
                    color: extraStyles.colors.text,
                    ...mainTitle.style,
                  }}
                >
                  {mainTitle.value}
                </span>
                <br />
                <span
                  data-element-type='[{"type":"text","index_path":"highlightedText.value"},{"type":"style","index_path":"highlightedText.style"}]'
                  style={{ color: extraStyles.colors.primary }}
                >
                  {highlightedText.value}
                </span>
              </h1>
            </div>

            {/* Description in bordered box */}
            <div
              className="rounded-xl p-5 mb-8"
              style={{
                backgroundColor: `${extraStyles.colors.background}B3`, // Use extraStyles.colors.background with 70% opacity
                borderLeft: `4px solid ${extraStyles.colors.primary}`,
              }}
            >
              <p
                data-element-type='[{"type":"text","index_path":"description.value"},{"type":"style","index_path":"description.style"}]'
                className="text-base leading-relaxed"
                style={{
                  color: extraStyles.colors.text,
                  ...description.style,
                }}
              >
                {description.value}
              </p>
            </div>

            {/* Action Buttons and Profile - Same Row */}
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-4">
                <button
                  data-action={moreAboutButton?.action ? JSON.stringify(moreAboutButton.action) : undefined}
                  className="px-6 py-3 rounded-full font-medium transition-colors duration-200 hover:opacity-80"
                  style={{
                    backgroundColor: extraStyles.colors.primary,
                    color: extraStyles.colors.buttonText || extraStyles.colors.background,
                    ...moreAboutButton.style
                  }}
                  onClick={(e) => {
                    console.log('ABOUT MORE BUTTON CLICK DEBUG:', {
                      button: 'moreAbout',
                      value: moreAboutButton?.value,
                      action: moreAboutButton?.action,
                      event: 'more_about_button_click'
                    });
                  }}
                >
                  <span
                    data-element-type='[{"type":"text","index_path":"moreAboutButton.value"},{"type":"style","index_path":"moreAboutButton.style"}]'
                  >
                    {moreAboutButton.value}
                  </span>
                </button>

                {/* Circular Arrow Button */}
                <button
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
                  style={{
                    backgroundColor: extraStyles.colors.primary,
                    color: extraStyles.colors.buttonText || '#000000',
                  }}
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
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex items-center space-x-3">
                <img
                  data-element-type='[{"type":"image","index_path":"profileImage.value"},{"type":"style","index_path":"profileImage.style"}]'
                  src={profileImage.value}
                  alt={profileImage.alt.value}
                  className="w-12 h-12 rounded-full object-cover"
                  style={profileImage.style}
                />
                <div>
                  <div
                    data-element-type='[{"type":"text","index_path":"profileName.value"},{"type":"style","index_path":"profileName.style"}]'
                    className="font-semibold text-sm"
                    style={{ color: extraStyles.colors.text, ...profileName.style }}
                  >
                    {profileName.value}
                  </div>
                  <div
                    data-element-type='[{"type":"text","index_path":"profileTitle.value"},{"type":"style","index_path":"profileTitle.style"}]'
                    className="text-xs"
                    style={{ color: extraStyles.colors.textSecondary, ...profileTitle.style }}
                  >
                    {profileTitle.value}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Single Feature Card Overlaying Both Columns */}
          <div 
            className="absolute bottom-0 right-0"
            style={{ position: "absolute" }}
          >
            <div 
              className="about-floating-card backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 shadow-2xl"
              style={{ 
                backgroundColor: 'rgba(27, 27, 27, 1)'
              }}
            >
              <div className="flex">
                {(features || []).map((feature, index) => {
                  if (!feature) return null;
                  return (
                  <React.Fragment key={index}>
                    <div
                      className="flex flex-col items-center text-center hover:bg-gray-800/30 transition-all duration-300 px-6 py-8 rounded-xl animate-fade-in-up"
                      style={{
                        animationDelay: `${index * 100}ms`,
                        minWidth: "180px"
                      }}
                    >
                      {/* Icon Container */}
                      <div 
                        className="mb-4 flex items-center justify-center"
                        style={{
                          color: extraStyles.colors.primary,
                        }}
                      >
                        {renderFeatureIcon(feature?.icon, index)}
                      </div>

                      {/* Title */}
                      <h3
                        data-element-type={`[{"type":"text","index_path":"features[${index}].title.value"},{"type":"style","index_path":"features[${index}].title.style"}]`}
                        className="font-semibold text-base leading-tight"
                        style={{
                          color: extraStyles.colors.foreground,
                          ...(feature.title?.style || {}),
                        }}
                      >
                        {feature.title?.value || ''}
                      </h3>
                      {/* Description */}
                      <p
                        data-element-type={`[{"type":"text","index_path":"features[${index}].description.value"},{"type":"style","index_path":"features[${index}].description.style"}]`}
                        className="text-sm mt-1 leading-relaxed"
                        style={{ 
                          color: extraStyles.colors.textSecondary,
                          ...(feature.description?.style || {})
                        }}
                      >
                        {feature.description?.value || ''}
                      </p>
                    </div>
                    
                    {/* Separator line - only show between items, not after the last one */}
                    {index < features.length - 1 && (
                      <div 
                        className="w-px bg-gray-600/50 mx-4 my-4"
                        style={{ minHeight: "80px" }}
                      ></div>
                    )}
                  </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default About;
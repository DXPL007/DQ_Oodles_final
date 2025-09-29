// templates/template2/components/WhatWeDo/WhatWeDo.jsx
import React from 'react';

const Whatwedo = ({ 
  sectionTitle = {
    value: "WHAT WE DO",
    style: {}
  },
  mainTitle = {
    value: "Powerful",
    style: {}
  },
  highlightedText = {
    value: "features",
    style: {}
  },
  titleEnd = {
    value: "for social growth",
    style: {}
  },
  description = {
    value: "Our powerful features are designed to drive social growth by expanding reach, boosting brand awareness. From targeted content strategies to we provide the tools you need to succeed in the dynamic social media landscape.",
    style: {}
  },
  featureTitle = {
    value: "Keyword research excellence",
    style: {}
  },
  discoverButton = {
    value: "Discover More",
    style: {},
    action: {
      type: "scroll_to_component",
      name: "Discover More Action",
      target: "services",
      options: { smooth: true, offset: -80 }
    }
  },
  mainImage = {
    value: "",
    alt: { value: "Woman with tablet and social media icons", style: {} },
    style: {},
    keyword: "woman with tablet and social media icons"
  },
  topRightImage = {
    value: "",
    alt: { value: "Woman with tablet", style: {} },
    style: {},
    keyword: "woman with tablet"
  },
  bottomRightImage = {
    value: "",
    alt: { value: "Man with laptop", style: {} },
    style: {},
    keyword: "man with laptop"
  },
  satisfiedClients = {
    value: "2,500 +",
    style: {}
  },
  clientsLabel = {
    value: "Satisficed Client",
    style: {}
  },
  clientsSubtext = {
    value: "Satisfied clients worldwide",
    style: {}
  },
  isEditMode = false,
  onEdit = () => {},
  onAction = () => {},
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
      accent: "#9EF01A"
    },
    extraColors: {},
    fonts: { primary: "Inter, sans-serif", secondary: "Georgia, serif" }
  }
}) => {
  const handleEdit = (field, value) => {
    if (isEditMode && onEdit) {
      onEdit(field, value);
    }
  };

  const handleAction = (action) => {
    if (onAction) {
      onAction(action);
    }
  };

  return (
    <section 
      id="whatwedo"
      data-component="Whatwedo"
      data-element-type='[{"type":"style","index_path":"sectionBackground.style"}]'
      className="relative text-white py-12 md:py-20 overflow-hidden"
      style={{
        fontFamily: extraStyles.fonts.primary,
        backgroundColor: extraStyles.colors.background,
        // ...sectionBackground?.style
      }}
    >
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

      {/* Mobile responsive styles */}
      <style>{`
        @media (max-width: 767px) {
          .whatwedo-images {
            display: none !important;
          }
          .whatwedo-floating-elements {
            display: none !important;
          }
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Section - Content */}
          <div className="space-y-8">
            {/* Section Title */}
            <div className="flex items-center space-x-3">
              <div 
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: extraStyles.colors.primary }}
              ></div>
              <h3 
                className="text-sm font-medium tracking-wider uppercase"
                data-element-type='[{"type":"text","index_path":"sectionTitle.value"},{"type":"style","index_path":"sectionTitle.style"}]'
                style={{ 
                  color: extraStyles.colors.foreground,
                  ...sectionTitle.style 
                }}
                onClick={() => handleEdit('sectionTitle', sectionTitle.value)}
              >
                {sectionTitle.value}
              </h3>
            </div>

            {/* Main Title */}
            <div className="space-y-2">
              <h1 
                className="text-4xl lg:text-5xl font-bold leading-tight"
                data-element-type='[{"type":"text","index_path":"mainTitle.value"},{"type":"style","index_path":"mainTitle.style"}]'
                style={{ 
                  color: extraStyles.colors.foreground,
                  ...mainTitle.style 
                }}
                onClick={() => handleEdit('mainTitle', mainTitle.value)}
              >
                {mainTitle.value}{' '}
                <span 
                  data-element-type='[{"type":"text","index_path":"highlightedText.value"},{"type":"style","index_path":"highlightedText.style"}]'
                  style={{ color: extraStyles.colors.primary, ...highlightedText.style }}
                  onClick={() => handleEdit('highlightedText', highlightedText.value)}
                >
                  {highlightedText.value}
                </span>{' '}
                <span 
                  data-element-type='[{"type":"text","index_path":"titleEnd.value"},{"type":"style","index_path":"titleEnd.style"}]'
                  style={{ color: extraStyles.colors.primary, ...titleEnd.style }}
                  onClick={() => handleEdit('titleEnd', titleEnd.value)}
                >
                  {titleEnd.value}
                </span>
              </h1>
            </div>

            {/* Description */}
            <p 
              className="text-gray-300 text-lg leading-relaxed max-w-lg"
              data-element-type='[{"type":"text","index_path":"description.value"},{"type":"style","index_path":"description.style"}]'
              style={description.style}
              onClick={() => handleEdit('description', description.value)}
            >
              {description.value}
            </p>

            {/* Feature with Icon */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: extraStyles.colors.primary }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    style={{ color: extraStyles.colors.buttonText || extraStyles.colors.background }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 
                    className="text-white text-lg font-semibold"
                    data-element-type='[{"type":"text","index_path":"featureTitle.value"},{"type":"style","index_path":"featureTitle.style"}]'
                    style={featureTitle.style}
                    onClick={() => handleEdit('featureTitle', featureTitle.value)}
                  >
                    {featureTitle.value}
                  </h3>
                </div>
              </div>
              
              {/* Vertical Separator */}
              <div 
                className="w-1 h-16 mx-6"
                style={{ backgroundColor: extraStyles.colors.primary }}
              ></div>
              
              <div>
                <p className="text-gray-400 text-base">Our powerful features are designed to drive social growth by.</p>
              </div>
            </div>

            {/* Discover More Button */}
            <div className="flex items-center space-x-4">
              <button 
                className="px-8 py-4 rounded-full font-medium transition-all duration-200 hover:opacity-80 flex items-center space-x-2"
                data-action={discoverButton?.action ? JSON.stringify(discoverButton.action) : undefined}
                style={{
                  backgroundColor: extraStyles.colors.primary,
                  color: extraStyles.colors.buttonText || extraStyles.colors.background,
                  ...discoverButton.style 
                }}
                onClick={(e) => {
                  console.log('WHATWEDO DISCOVER BUTTON CLICK DEBUG:', {
                    button: 'discover',
                    value: discoverButton?.value,
                    action: discoverButton?.action,
                    event: 'discover_button_click'
                  });
                }}
              >
                <span
                  data-element-type='[{"type":"text","index_path":"discoverButton.value"},{"type":"style","index_path":"discoverButton.style"}]'
                >
                  {discoverButton.value}
                </span>
              </button>

              {/* Separate Circular Arrow Button */}
              <button 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
                style={{ backgroundColor: extraStyles.colors.primary, color: extraStyles.colors.buttonText || extraStyles.colors.background }}
                data-action={discoverButton?.action ? JSON.stringify(discoverButton.action) : undefined}
                onClick={(e) => {
                  console.log('WHATWEDO ARROW BUTTON CLICK DEBUG:', {
                    button: 'arrow',
                    value: discoverButton?.value, // Using discoverButton's value for logging clarity, though it's an arrow
                    action: discoverButton?.action,
                    event: 'whatwedo_arrow_button_click'
                  });
                }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Section - Images */}
          <div className="whatwedo-images relative">
  <div className="grid grid-cols-2 gap-4" style={{ height: '480px' }}>
    {/* Main Image - Matches left content height */}
    <div className="col-span-1 row-span-2 relative" style={{ height: '480px' }}>
      <div className="relative overflow-hidden rounded-2xl w-full h-full">
        {mainImage?.value && mainImage.value !== "image_url" ? (
          <img 
            src={mainImage.value}
            alt={mainImage.alt?.value || "Main image"}
            className="w-full h-full object-cover"
            data-element-type='[{"type":"image","index_path":"mainImage.value"},{"type":"style","index_path":"mainImage.style"}]'
            style={mainImage.style}
            onClick={() => handleEdit('mainImage', mainImage.value)}
          />
        ) : (typeof window !== 'undefined' && window.__BUILDER_STATE__ && (window.__BUILDER_STATE__.editMode || isEditMode)) ? (
          <button
            data-element-type='[{"type":"image","index_path":"mainImage.value"},{"type":"style","index_path":"mainImage.style"}]'
            className="w-full h-full border-2 border-dashed border-gray-300 rounded-2xl hover:border-gray-400 transition-colors duration-200 bg-gray-50 hover:bg-gray-100 flex items-center justify-center"
            style={mainImage?.style || {}}
          >
            <div className="flex flex-col items-center">
              <svg className="w-12 h-12 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="text-sm text-gray-500 font-medium">Add Main Image</span>
            </div>
          </button>
        ) : (
          <div 
            className="w-full h-full flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300 rounded-2xl hover:border-gray-400 transition-colors duration-200 bg-gray-50 hover:bg-gray-100"
            data-element-type='[{"type":"image","index_path":"mainImage.value"},{"type":"style","index_path":"mainImage.style"}]'
            style={mainImage?.style || {}}
          >
            <span className="text-lg font-medium text-gray-500">Main Image</span>
          </div>
        )}
      </div>
    </div>

    {/* Top Right Image - Fixed height (half of main image) */}
    <div className="col-span-1 relative" style={{ height: '230px' }}>
      <div className="relative overflow-hidden rounded-2xl w-full h-full">
        {topRightImage?.value && topRightImage.value !== "image_url" ? (
          <img 
            src={topRightImage.value}
            alt={topRightImage.alt?.value || "Top right image"}
            className="w-full h-full object-cover"
            data-element-type='[{"type":"image","index_path":"topRightImage.value"},{"type":"style","index_path":"topRightImage.style"}]'
            style={topRightImage.style}
            onClick={() => handleEdit('topRightImage', topRightImage.value)}
          />
        ) : (typeof window !== 'undefined' && window.__BUILDER_STATE__ && (window.__BUILDER_STATE__.editMode || isEditMode)) ? (
          <button
            data-element-type='[{"type":"image","index_path":"topRightImage.value"},{"type":"style","index_path":"topRightImage.style"}]'
            className="w-full h-full border-2 border-dashed border-gray-300 rounded-2xl hover:border-gray-400 transition-colors duration-200 bg-gray-50 hover:bg-gray-100 flex items-center justify-center"
            style={topRightImage?.style || {}}
          >
            <div className="flex flex-col items-center">
              <svg className="w-8 h-8 text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="text-xs text-gray-500 font-medium">Add Image</span>
            </div>
          </button>
        ) : (
          <div 
            className="w-full h-full flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300 rounded-2xl hover:border-gray-400 transition-colors duration-200 bg-gray-50 hover:bg-gray-100"
            data-element-type='[{"type":"image","index_path":"topRightImage.value"},{"type":"style","index_path":"topRightImage.style"}]'
            style={topRightImage?.style || {}}
          >
            <span className="text-sm font-medium text-gray-500">Top Image</span>
          </div>
        )}
      </div>
    </div>

    {/* Bottom Right Image - Fixed height (half of main image) */}
    <div className="col-span-1 relative" style={{ height: '230px' }}>
      <div className="relative overflow-hidden rounded-2xl w-full h-full">
        {bottomRightImage?.value && bottomRightImage.value !== "image_url" ? (
          <img 
            src={bottomRightImage.value}
            alt={bottomRightImage.alt?.value || "Bottom right image"}
            className="w-full h-full object-cover"
            data-element-type='[{"type":"image","index_path":"bottomRightImage.value"},{"type":"style","index_path":"bottomRightImage.style"}]'
            style={bottomRightImage.style}
            onClick={() => handleEdit('bottomRightImage', bottomRightImage.value)}
          />
        ) : (typeof window !== 'undefined' && window.__BUILDER_STATE__ && (window.__BUILDER_STATE__.editMode || isEditMode)) ? (
          <button
            data-element-type='[{"type":"image","index_path":"bottomRightImage.value"},{"type":"style","index_path":"bottomRightImage.style"}]'
            className="w-full h-full border-2 border-dashed border-gray-300 rounded-2xl hover:border-gray-400 transition-colors duration-200 bg-gray-50 hover:bg-gray-100 flex items-center justify-center"
            style={bottomRightImage?.style || {}}
          >
            <div className="flex flex-col items-center">
              <svg className="w-8 h-8 text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="text-xs text-gray-500 font-medium">Add Image</span>
            </div>
          </button>
        ) : (
          <div 
            className="w-full h-full flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300 rounded-2xl hover:border-gray-400 transition-colors duration-200 bg-gray-50 hover:bg-gray-100"
            data-element-type='[{"type":"image","index_path":"bottomRightImage.value"},{"type":"style","index_path":"bottomRightImage.style"}]'
            style={bottomRightImage?.style || {}}
          >
            <span className="text-sm font-medium text-gray-500">Bottom Image</span>
          </div>
        )}
      </div>
    </div>
  </div>

  {/* Floating Client Stats Card - New Position */}
  <div 
    className="absolute -bottom-2 -left-16 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50 z-20"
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
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
          style={{ color: extraStyles.colors.buttonText || extraStyles.colors.background }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div>
        <div 
          data-element-type='[{"type":"text","index_path":"satisfiedClients.value"},{"type":"style","index_path":"satisfiedClients.style"}]'
          className="text-xl font-bold text-white"
          style={satisfiedClients.style}
          onClick={() => handleEdit('satisfiedClients', satisfiedClients.value)}
        >
          {satisfiedClients.value}
        </div>
        <div 
          data-element-type='[{"type":"text","index_path":"clientsLabel.value"},{"type":"style","index_path":"clientsLabel.style"}]'
          className="text-sm text-gray-400"
          style={{ 
            color: clientsLabel?.style?.color || extraStyles.colors.textSecondary, 
            ...clientsLabel.style 
          }}
          onClick={() => handleEdit('clientsLabel', clientsLabel.value)}
        >
          {clientsLabel.value}
        </div>
        <div 
          data-element-type='[{"type":"text","index_path":"clientsSubtext.value"},{"type":"style","index_path":"clientsSubtext.style"}]'
          className="text-xs text-gray-500"
          style={{ 
            color: clientsSubtext?.style?.color || extraStyles.colors.textSecondary, 
            ...clientsSubtext.style 
          }}
          onClick={() => handleEdit('clientsSubtext', clientsSubtext.value)}
        >
          {clientsSubtext.value}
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

export default Whatwedo; 

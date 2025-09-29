// templates/template1/components/Testimonials/Testimonials.jsx
import React from 'react';

const Testimonials = ({ 
  sectionTitle = {
    value: "What Our Sweet Customers Say",
    style: {}
  },
  subtitle = {
    value: "Don't just take our word for it - hear from our happy customers!",
    style: {}
  },
  sectionBackground = {
    value: "linear-gradient(to bottom right, #fdf2f8, #faf5ff)",
    style: {}
  },
  decorativeEmojis = {
    value: "🍬🍭🧁🍫🍰",
    style: {}
  },
  testimonials = [
    {
      name: { value: "Emma Johnson", style: {} },
      role: { value: "Sweet Tooth Enthusiast", style: {} },
      content: { value: "The chocolates from Sweet Treats are absolutely divine! The quality and craftsmanship are unmatched. I order them for every special occasion.", style: {} },
      rating: { value: 5, style: {} },
      avatar: { 
        value: "https://images.unsplash.com/photo-1494790108755-2616ca9b5dfe3?w=150&h=150&fit=crop&crop=face", 
        alt: { value: "Emma Johnson", style: {} },
        style: {} 
      }
    },
    {
      name: { value: "Michael Chen", style: {} },
      role: { value: "Event Planner", style: {} },
      content: { value: "I've been using Sweet Treats for all my events for over 3 years. Their custom candy displays are always a hit with guests and the taste is incredible!", style: {} },
      rating: { value: 5, style: {} },
      avatar: { 
        value: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face", 
        alt: { value: "Michael Chen", style: {} },
        style: {} 
      }
    },
    {
      name: { value: "Sarah Williams", style: {} },
      role: { value: "Mom of Three", style: {} },
      content: { value: "My kids absolutely love the gummy bears and lollipops! It's rare to find candies that are both delicious and made with natural ingredients.", style: {} },
      rating: { value: 5, style: {} },
      avatar: { 
        value: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face", 
        alt: { value: "Sarah Williams", style: {} },
        style: {} 
      }
    },
    {
      name: { value: "David Rodriguez", style: {} },
      role: { value: "Corporate Client", style: {} },
      content: { value: "Sweet Treats provided amazing candy favors for our company retreat. Professional service, beautiful presentation, and incredible taste!", style: {} },
      rating: { value: 5, style: {} },
      avatar: { 
        value: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face", 
        alt: { value: "David Rodriguez", style: {} },
        style: {} 
      }
    }
  ],
  extraStyles = {
    colors: { primary: "#ff6b9d", secondary: "#4ecdc4", background: "#ffffff", foreground: "#333333" },
    extraColors: {},
    fonts: { primary: "Arial, sans-serif", secondary: "Georgia, serif" }
  }
}) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span 
        key={i} 
        className={`text-xl ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      >
        ⭐
      </span>
    ));
  };

  return (
    <section 
      id="testimonials"
      data-component="Testimonials" 
      data-element-type='[{"type":"style","index_path":"sectionBackground.style"}]'
      className="py-20"
      style={{ 
        fontFamily: extraStyles.fonts.primary,
        backgroundColor: extraStyles.colors.background
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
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
            data-element-type='[{"type":"text","index_path":"subtitle.value"},{"type":"style","index_path":"subtitle.style"}]'
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed px-4"
            style={subtitle.style}
          >
            {subtitle.value}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 relative overflow-hidden"
              style={{
                backgroundColor: extraStyles.colors.cardBackground,
                color: extraStyles.colors.cardText
              }}
            >
              {/* Quote decoration */}
              <div className="absolute top-4 right-4 text-6xl text-pink-100 font-serif">"</div>
              
              <div className="relative z-10">
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {renderStars(testimonial?.rating?.value || 5)}
                </div>

                {/* Content */}
                <p 
                  data-element-type={`[{"type":"text","index_path":"testimonials[${index}].content.value"},{"type":"style","index_path":"testimonials[${index}].content.style"}]`}
                  className="text-gray-700 leading-relaxed mb-6 text-sm sm:text-base md:text-lg italic"
                  style={testimonial?.content?.style || {}}
                >
                  "{testimonial?.content?.value || "Great testimonial content"}"
                </p>

                {/* Author */}
                <div className="flex items-center">
                  <div className="relative">
                    <img
                      data-element-type={`[{"type":"image","index_path":"testimonials[${index}].avatar.value"},{"type":"style","index_path":"testimonials[${index}].avatar.style"}]`}
                      src={testimonial?.avatar?.value || "https://via.placeholder.com/150x150"}
                      alt={testimonial?.avatar?.alt?.value || "Customer avatar"}
                      className="w-16 h-16 rounded-full object-cover border-4 border-pink-200"
                      style={testimonial?.avatar?.style || {}}
                    />
                    <div className="absolute -bottom-1 -right-1 text-2xl">🍭</div>
                  </div>
                  <div className="ml-4">
                    <h4 
                      data-element-type={`[{"type":"text","index_path":"testimonials[${index}].name.value"},{"type":"style","index_path":"testimonials[${index}].name.style"}]`}
                      className="font-semibold text-gray-800 text-sm sm:text-base md:text-lg"
                      style={{
                        color: extraStyles.colors.foreground,
                        ...testimonial?.name?.style || {}
                      }}
                    >
                      {testimonial?.name?.value || "Customer Name"}
                    </h4>
                    <p 
                      data-element-type={`[{"type":"text","index_path":"testimonials[${index}].role.value"},{"type":"style","index_path":"testimonials[${index}].role.style"}]`}
                      className="text-pink-600 text-xs sm:text-sm"
                      style={{
                        color: extraStyles.colors.primary,
                        ...testimonial?.role?.style || {}
                      }}
                    >
                      {testimonial?.role?.value || "Customer Role"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
};

export default Testimonials;
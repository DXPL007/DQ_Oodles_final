// templates/template2/components/Testimonials/Testimonials.jsx
import React from 'react';

const Testimonials = ({ 
  sectionTitle = {
    value: "TESTIMONIALS",
    style: {}
  },
  mainTitle = {
    value: "What our clients say about us",
    style: {}
  },
  highlightedText = {
    value: "clients",
    style: {}
  },
  titleEnd = {
    value: "about us",
    style: {}
  },
  allTestimonialButton = {
    value: "All Testimonial",
    style: {},
    action: {
      type: "scroll_to_component",
      name: "All Testimonials Action",
      target: "footer",
      options: { smooth: true, offset: -80 }
    }
  },
  testimonials = [
    {
      quote: {
        value: "Working with this team has been a game-changer for our brand. Our engagement skyrocketed and we've seen a noticeable increase in sales.",
        style: {}
      },
      clientName: {
        value: "Sarah Johnson",
        style: {}
      },
      clientTitle: {
        value: "Marketing Director",
        style: {}
      },
      clientImage: {
        value: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=150&w=150&fit=crop&crop=face",
        alt: { value: "Sarah Johnson", style: {} },
        style: {},
        keyword: "professional business woman portrait"
      },
      instagramFollowers: {
        value: "80 k",
        style: {}
      },
      instagramLabel: {
        value: "Instagram Followers",
        style: {}
      }
    },
    {
      quote: {
        value: "The social media strategies they developed for us have transformed our online presence completely. Highly recommend their services!",
        style: {}
      },
      clientName: {
        value: "Michael Chen",
        style: {}
      },
      clientTitle: {
        value: "CEO",
        style: {}
      },
      clientImage: {
        value: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=150&w=150&fit=crop&crop=face",
        alt: { value: "Michael Chen", style: {} },
        style: {},
        keyword: "professional business man portrait"
      },
      instagramFollowers: {
        value: "200 M+",
        style: {}
      },
      instagramLabel: {
        value: "Instagram Followers",
        style: {}
      }
    },
    {
      quote: {
        value: "Outstanding results and exceptional service. Our social media ROI has improved dramatically since partnering with them.",
        style: {}
      },
      clientName: {
        value: "Emily Rodriguez",
        style: {}
      },
      clientTitle: {
        value: "Brand Manager",
        style: {}
      },
      clientImage: {
        value: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=150&w=150&fit=crop&crop=face",
        alt: { value: "Emily Rodriguez", style: {} },
        style: {},
        keyword: "professional business woman portrait"
      },
      instagramFollowers: {
        value: "150 k",
        style: {}
      },
      instagramLabel: {
        value: "Instagram Followers",
        style: {}
      }
    }
  ],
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
  
  return (
    <section 
      id="testimonials"
      data-component="Testimonials" 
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
          .testimonials-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          .testimonial-card {
            padding: 1rem !important;
          }
          .testimonials-header {
            display: none !important;
          }
          .testimonials-separator {
            display: none !important;
          }
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="testimonials-header flex items-center justify-between mb-16">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-4">
              <span 
                className="text-lg font-bold leading-none top-2"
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
            
            <h1 
              data-element-type='[{"type":"text","index_path":"mainTitle.value"},{"type":"style","index_path":"mainTitle.style"}]'
              className="text-4xl md:text-5xl font-bold"
              style={{ color: extraStyles.colors.text, ...mainTitle.style }}
            >
              What our{" "}
              <span 
                data-element-type='[{"type":"text","index_path":"highlightedText.value"},{"type":"style","index_path":"highlightedText.style"}]'
                style={{ color: extraStyles.colors.primary }}
              >
                {highlightedText.value}
              </span>{" "}
              are saying
            </h1>
          </div>
          
          <div className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <button 
                data-action={allTestimonialButton?.action ? JSON.stringify(allTestimonialButton.action) : undefined}
                className="px-6 py-3 rounded-l-full font-medium transition-colors duration-200 hover:opacity-80"
                style={{
                  backgroundColor: extraStyles.colors.primary,
                  color: extraStyles.colors.buttonText || extraStyles.colors.text,
                  ...allTestimonialButton.style
                }}
                onClick={(e) => {
                  console.log('TESTIMONIALS ALL BUTTON CLICK DEBUG:', {
                    button: 'allTestimonial',
                    value: allTestimonialButton?.value,
                    action: allTestimonialButton?.action,
                    event: 'all_testimonial_button_click'
                  });
                }}
              >
                <span
                  data-element-type='[{"type":"text","index_path":"allTestimonialButton.value"},{"type":"style","index_path":"allTestimonialButton.style"}]'
                >
                  {allTestimonialButton.value}
                </span>
              </button>
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center -ml-1"
                style={{ backgroundColor: extraStyles.colors.primary }}
              >
                <svg className="w-5 h-5" style={{ color: extraStyles.colors.buttonText || '#000000' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        {/* Separator Line */}
        <div className="testimonials-separator w-full h-px bg-gray-700/50 mb-16"></div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid grid lg:grid-cols-3 gap-4 md:gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div 
              key={index}
              className="backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:bg-gray-900/30 transition-all duration-300 flex flex-col"
              style={{ 
                backgroundColor: 'rgba(27, 27, 27, 0.7)',
                minHeight: "320px"
              }}
            >
              {/* Quote */}
              <div className="mb-6 flex-1">
                <p 
                  data-element-type={`[{"type":"text","index_path":"testimonials[${index}].quote.value"},{"type":"style","index_path":"testimonials[${index}].quote.style"}]`}
                  className="text-base leading-relaxed"
                  style={{ color: extraStyles.colors.text, ...testimonial.quote.style }}
                >
                  "{testimonial.quote.value}"
                </p>
              </div>

              {/* Client Info */}
              <div className="flex items-center space-x-3 mb-4">
                <img
                  data-element-type={`[{"type":"image","index_path":"testimonials[${index}].clientImage.value"},{"type":"style","index_path":"testimonials[${index}].clientImage.style"}]`}
                  src={testimonial.clientImage.value}
                  alt={testimonial.clientImage.alt.value}
                  className="w-12 h-12 rounded-full object-cover"
                  style={testimonial.clientImage.style}
                />
                <div className="flex-1 py-2">
                  <h4 
                    data-element-type={`[{"type":"text","index_path":"testimonials[${index}].clientName.value"},{"type":"style","index_path":"testimonials[${index}].clientName.style"}]`}
                    className="font-semibold text-lg"
                    style={{ color: extraStyles.colors.text, ...testimonial.clientName.style }}
                  >
                    {testimonial.clientName.value}
                  </h4>
                  <p 
                    data-element-type={`[{"type":"text","index_path":"testimonials[${index}].clientTitle.value"},{"type":"style","index_path":"testimonials[${index}].clientTitle.style"}]`}
                    className="text-sm"
                    style={{ color: extraStyles.colors.textSecondary, ...testimonial.clientTitle.style }}
                  >
                    {testimonial.clientTitle.value}
                  </p>
                </div>
              </div>

              {/* Separator Line */}
              <div className="w-full h-px bg-gray-700/30 mb-4"></div>

              {/* Instagram Stats */}
              <div className="flex items-center justify-between py-3">
                <div>
                  <p 
                    data-element-type={`[{"type":"text","index_path":"testimonials[${index}].instagramFollowers.value"},{"type":"style","index_path":"testimonials[${index}].instagramFollowers.style"}]`}
                    className="font-bold text-3xl"
                    style={{ color: extraStyles.colors.primary, ...testimonial.instagramFollowers.style }}
                  >
                    {testimonial.instagramFollowers.value}
                  </p>
                  <p 
                    data-element-type={`[{"type":"text","index_path":"testimonials[${index}].instagramLabel.value"},{"type":"style","index_path":"testimonials[${index}].instagramLabel.style"}]`}
                    className="text-sm"
                    style={{ color: extraStyles.colors.text, ...testimonial.instagramLabel.style }}
                  >
                    {testimonial.instagramLabel.value}
                  </p>
                </div>
                <div className="text-6xl opacity-20">
                  <svg 
                    className="w-16 h-16" 
                    style={{ color: extraStyles.colors.primary }}
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                  </svg>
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

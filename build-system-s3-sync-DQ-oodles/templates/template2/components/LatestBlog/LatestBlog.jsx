// templates/template2/components/LatestBlog/LatestBlog.jsx
import React from 'react';

const LatestBlog = ({ 
  sectionTitle = {
    value: "LATEST BLOG",
    style: {}
  },
  mainTitle = {
    value: "Insights from our",
    style: {}
  },
  highlightedText = {
    value: "experts",
    style: {}
  },
  seeAllButton = {
    value: "See All Post",
    style: {},
    action: {
      type: "scroll_to_component",
      name: "See All Blogs Action",
      target: "footer",
      options: { smooth: true, offset: -80 }
    }
  },
  blogPosts = [
    {
      image: {
        value: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop",
        alt: { value: "Social Media Strategy", style: {} },
        style: {}
      },
      title: {
        value: "How to Choose the Right Social Media Platforms for Your Brand",
        style: {}
      },
      readMoreText: {
        value: "Read More",
        style: {},
      }
    },
    {
      image: {
        value: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=250&fit=crop",
        alt: { value: "Digital Marketing", style: {} },
        style: {}
      },
      title: {
        value: "Navigating the Digital Landscape Tips for Small Businesses",
        style: {}
      },
      readMoreText: {
        value: "Read More",
        style: {},
      }
    },
    {
      image: {
        value: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop",
        alt: { value: "Web Development", style: {} },
        style: {}
      },
      title: {
        value: "Web Development Essentials: What Every Business Needs",
        style: {}
      },
      readMoreText: {
        value: "Read More",
        style: {},
      }
    }
  ],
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
      id="latest-blog"
      data-component="LatestBlog" 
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
          .blog-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          .blog-card {
            padding: 1rem !important;
          }
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-16">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-4">
              <span 
                className="text-lg font-bold leading-none"
                style={{ color: extraStyles.colors.primary }}
              >
                *
              </span>
              <h2 
                data-element-type='[{"type":"text","index_path":"sectionTitle.value"},{"type":"style","index_path":"sectionTitle.style"}]'
                className="text-white text-sm font-medium tracking-wider uppercase"
                style={sectionTitle.style}
              >
                {sectionTitle.value}
              </h2>
            </div>
            
            <h1 
              data-element-type='[{"type":"text","index_path":"mainTitle.value"},{"type":"style","index_path":"mainTitle.style"}]'
              className="text-white text-4xl md:text-5xl font-bold"
              style={mainTitle.style}
            >
              {mainTitle.value}{" "}
              <span 
                data-element-type='[{"type":"text","index_path":"highlightedText.value"},{"type":"style","index_path":"highlightedText.style"}]'
                style={{ color: extraStyles.colors.primary }}
              >
                {highlightedText.value}
              </span>
            </h1>
          </div>
          
          <div className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <button 
                data-action={seeAllButton?.action ? JSON.stringify(seeAllButton.action) : undefined}
                className="text-white px-6 py-3 rounded-l-full font-medium transition-colors duration-200 hover:opacity-80"
                style={{
                  backgroundColor: "#69727d",
                  ...seeAllButton.style
                }}
                onClick={(e) => {
                  console.log('LATESTBLOG SEE ALL BUTTON CLICK DEBUG:', {
                    button: 'seeAll',
                    value: seeAllButton?.value,
                    action: seeAllButton?.action,
                    event: 'see_all_button_click'
                  });
                }}
              >
                <span
                  data-element-type='[{"type":"text","index_path":"seeAllButton.value"},{"type":"style","index_path":"seeAllButton.style"}]'
                >
                  {seeAllButton.value}
                </span>
              </button>
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center -ml-1"
                style={{ backgroundColor: extraStyles.colors.primary }}
              >
                <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        {/* Separator Line */}
        <div className="w-full h-px bg-gray-700/50 mb-16"></div>

        {/* Blog Posts Grid */}
        <div className="blog-grid grid lg:grid-cols-3 gap-4 md:gap-8">
          {blogPosts.map((post, index) => (
            <article 
              key={index}
              className="group cursor-pointer"
            >
              {/* Post Image */}
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img
                  data-element-type={`[{"type":"image","index_path":"blogPosts[${index}].image.value"},{"type":"style","index_path":"blogPosts[${index}].image.style"}]`}
                  src={post.image.value}
                  alt={post.image.alt.value}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  style={post.image.style}
                />
              </div>
              
              {/* Post Content */}
              <div>
                <h3 
                  data-element-type={`[{"type":"text","index_path":"blogPosts[${index}].title.value"},{"type":"style","index_path":"blogPosts[${index}].title.style"}]`}
                  className="text-white text-xl font-semibold mb-4 leading-relaxed group-hover:text-lime-400 transition-colors duration-200"
                  style={post.title.style}
                >
                  {post.title.value}
                </h3>
                
                {/* Read More Link */}
                <div className="flex items-center space-x-2">
                  <span 
                    data-element-type={`[{"type":"text","index_path":"blogPosts[${index}].readMoreText.value"},{"type":"style","index_path":"blogPosts[${index}].readMoreText.style"}]`}
                    className="font-medium transition-colors duration-200"
                    style={{ color: extraStyles.colors.primary, ...post.readMoreText.style }}
                  >
                    {post.readMoreText.value}
                  </span>
                  <svg 
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" 
                    style={{ color: extraStyles.colors.primary }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestBlog;

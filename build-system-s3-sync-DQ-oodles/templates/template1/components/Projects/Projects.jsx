// templates/template1/components/Projects/Projects.jsx
import React from 'react';

const Projects = ({ 
  sectionTitle = {
    value: "Our Sweet Creations",
    style: {}
  },
  description = {
    value: "Discover our delicious range of handcrafted candies and treats",
    style: {}
  },
  sectionBackground = {
    value: "linear-gradient(to bottom right, #fdf2f8, #faf5ff)",
    style: {}
  },
  addToCartText = {
    value: "View details",
    style: {}
  },
  products = [
    {
      title: { value: "Artisan Chocolates", style: {} },
      description: { value: "Premium handcrafted chocolates with unique flavors and beautiful designs", style: {} },
      image: { 
        value: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=600&q=80", 
        alt: { value: "Artisan chocolates", style: {} },
        style: {} 
      },
      price: { value: "$24.99", style: {} },
      category: { value: "Chocolates", style: {} }
    },
    {
      title: { value: "Rainbow Lollipops", style: {} },
      description: { value: "Colorful swirl lollipops that taste as amazing as they look", style: {} },
      image: { 
        value: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80", 
        alt: { value: "Rainbow lollipops", style: {} },
        style: {} 
      },
      price: { value: "$12.99", style: {} },
      category: { value: "Lollipops", style: {} }
    },
    {
      title: { value: "Gourmet Gummies", style: {} },
      description: { value: "Soft, chewy gummies in exotic flavors made with real fruit juice", style: {} },
      image: { 
        value: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=600&q=80", 
        alt: { value: "Gourmet gummies", style: {} },
        style: {} 
      },
      price: { value: "$18.99", style: {} },
      category: { value: "Gummies", style: {} }
    },
    {
      title: { value: "Cotton Candy Dreams", style: {} },
      description: { value: "Light, fluffy cotton candy in magical flavors and colors", style: {} },
      image: { 
        value: "https://images.unsplash.com/photo-1601924469970-0adfa08e0ba9?w=600&q=80", 
        alt: { value: "Cotton candy", style: {} },
        style: {} 
      },
      price: { value: "$8.99", style: {} },
      category: { value: "Cotton Candy", style: {} }
    },
    {
      title: { value: "Caramel Delights", style: {} },
      description: { value: "Rich, buttery caramels with sea salt and vanilla notes", style: {} },
      image: { 
        value: "https://images.unsplash.com/photo-1587736516968-ea2c34bd7b57?w=600&q=80", 
        alt: { value: "Caramel candies", style: {} },
        style: {} 
      },
      price: { value: "$16.99", style: {} },
      category: { value: "Caramels", style: {} }
    },
    {
      title: { value: "Candy Gift Boxes", style: {} },
      description: { value: "Beautiful gift boxes filled with our signature candy selection", style: {} },
      image: { 
        value: "https://images.unsplash.com/photo-1549652017-67241bf52e42?w=600&q=80", 
        alt: { value: "Candy gift box", style: {} },
        style: {} 
      },
      price: { value: "$34.99", style: {} },
      category: { value: "Gift Sets", style: {} }
    }
  ],
  extraStyles = {
    colors: { primary: "#ff6b9d", secondary: "#4ecdc4", background: "#ffffff", foreground: "#333333" },
    extraColors: {},
    fonts: { primary: "Arial, sans-serif", secondary: "Georgia, serif" }
  }
}) => {
  return (
    <section 
      id="projects"
      data-component="Projects" 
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
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed px-4"
            style={description.style}
          >
            {description.value}
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product, index) => (
            <div 
              key={index}
              className="rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:scale-105 flex flex-col h-full"
              style={{
                backgroundColor: extraStyles.colors.cardBackground,
                color: extraStyles.colors.cardText
              }}
            >
              <div className="relative overflow-hidden">
                <img
                  data-element-type={`[{"type":"image","index_path":"products[${index}].image.value"},{"type":"style","index_path":"products[${index}].image.style"}]`}
                  src={product?.image?.value || "https://via.placeholder.com/600x400"}
                  alt={product?.image?.alt?.value || "Product image"}
                  className="w-full h-48 sm:h-56 md:h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  style={product?.image?.style || {}}
                />
                
                {/* Category overlay - top left */}
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3 max-w-[calc(50%-12px)]">
                  <span 
                    data-element-type={`[{"type":"text","index_path":"products[${index}].category.value"},{"type":"style","index_path":"products[${index}].category.style"}]`}
                    className="inline-block bg-pink-600 text-white px-2 py-1 rounded-full text-xs sm:text-sm font-medium truncate"
                    style={{
                      backgroundColor: extraStyles.colors.primary,
                      ...product?.category?.style || {}
                    }}
                    title={product?.category?.value || "Category"}
                  >
                    {product?.category?.value || "Category"}
                  </span>
                </div>
                
                {/* Price overlay - top right */}
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3 max-w-[calc(50%-12px)]">
                  <span 
                    data-element-type={`[{"type":"text","index_path":"products[${index}].price.value"},{"type":"style","index_path":"products[${index}].price.style"}]`}
                    className="inline-block bg-white/90 backdrop-blur-sm text-gray-800 px-2 py-1 rounded-full text-xs sm:text-sm font-semibold truncate"
                    style={product?.price?.style || {}}
                    title={product?.price?.value || "$0.00"}
                  >
                    {product?.price?.value || "$0.00"}
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-6 flex flex-col flex-grow">
                <h3 
                  data-element-type={`[{"type":"text","index_path":"products[${index}].title.value"},{"type":"style","index_path":"products[${index}].title.style"}]`}
                  className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3"
                  style={{
                    color: extraStyles.colors.foreground,
                    ...product?.title?.style || {}
                  }}
                >
                  {product?.title?.value || "Product Title"}
                </h3>
                <p 
                  data-element-type={`[{"type":"text","index_path":"products[${index}].description.value"},{"type":"style","index_path":"products[${index}].description.style"}]`}
                  className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed flex-grow"
                  style={product?.description?.style || {}}
                >
                  {product?.description?.value || "Product description"}
                </p>
                <button 
                  data-element-type={`[{"type":"text","index_path":"products[${index}].buttonText.value"},{"type":"style","index_path":"products[${index}].buttonText.style"}]`}
                  className="w-full sm:w-auto sm:min-w-[120px] bg-pink-600 hover:bg-pink-700 text-white font-medium py-2 px-3 sm:px-4 rounded-lg transition-colors duration-200 mt-auto text-sm sm:text-base"
                  style={{ 
                    backgroundColor: extraStyles.colors.primary,
                    ...(product?.buttonText?.style || addToCartText.style)
                  }}
                >
                  {product?.buttonText?.value || addToCartText.value}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
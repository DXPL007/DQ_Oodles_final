const template1Schema = {
  templateId: "template1",
  availableComponents: [
    { "name": "Navbar", "description": "Navigation bar with menu items, and CTA button" },
    { "name": "Hero", "description": "Main hero section with title, description, and action buttons" },
    { "name": "About", "description": "About section with description, features, and image" },
    { "name": "Projects", "description": "Portfolio/projects showcase with grid layout" },
    { "name": "Testimonials", "description": "Customer testimonials with ratings and photos" },
    { "name": "Contact", "description": "Contact form with name, email, phone, and message fields" },
    { "name": "Footer", "description": "Footer with company info, links, and social media" }
  ],
  multiPageStructure: [
    { "page": "Home", "components": ["Navbar", "Hero", "About", "Projects", "Testimonials", "Footer"] },
    { "page": "About", "components": ["Navbar", "Hero", "About", "Testimonials", "Footer"] },
    { "page": "Services", "components": ["Navbar", "Hero", "Projects", "About", "Footer"] },
    { "page": "Contact", "components": ["Navbar", "Hero", "Contact", "About", "Footer"] }
  ],
  componentDataStructures: {
    Navbar: {
      "navItems": [
        {"value": "Home", "href": "#home", "style": {}},
        {"value": "About", "href": "#about", "style": {}},
        {"value": "Services", "href": "#services", "style": {}},
        {"value": "Contact", "href": "#contact", "style": {}}
      ],
      "ctaButton": {
        "value": "[Call to Action]",
        "style": {}
      }
    },
    Hero: {
      "title": {
        "value": "[Page-specific headline]",
        "style": {}
      },
      "subtitle": {
        "value": "[Page-specific supporting description]",
        "style": {}
      },
      "ctaButtons": [
        {"value": "[Page-appropriate button text]", "style": {}}
      ],
      "backgroundImage": {
        "value": "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "alt": {"value": "[descriptive alt text]", "style": {}},
        "style": {},
        "keyword": "[page and category-specific hero background image keyword]"
      }
    },
    About: {
      "sectionTitle": {
        "value": "[Page-appropriate section title]",
        "style": {}
      },
      "description": {
        "value": "[Page-specific detailed description]",
        "style": {}
      },
      "features": [
        {
          "icon": {"value": "🏭", "style": {}},
          "title": {"value": "[Feature Title]", "style": {}},
          "description": {"value": "[Feature Description]", "style": {}}
        },
        {
          "icon": {"value": "🌱", "style": {}},
          "title": {"value": "[Feature Title]", "style": {}},
          "description": {"value": "[Feature Description]", "style": {}}
        },
        {
          "icon": {"value": "💝", "style": {}},
          "title": {"value": "[Feature Title]", "style": {}},
          "description": {"value": "[Feature Description]", "style": {}}
        }
      ],
      "image": {
        "value": "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "alt": {"value": "[descriptive alt text]", "style": {}},
        "style": {},
        "keyword": "[page and category-specific about image keyword]"
      }
    },
    Projects: {
      "sectionTitle": {
        "value": "[Page-appropriate section title]",
        "style": {}
      },
      "description": {
        "value": "[Page-specific section description]",
        "style": {}
      },
      "products": [
        {
          "title": {"value": "[Product/Service Name]", "style": {}},
          "description": {"value": "[Product/Service Description]", "style": {}},
          "image": {
            "value": "[category-specific product image keyword]",
            "alt": {"value": "[product image alt text]", "style": {}},
            "style": {},
            "keyword": "[category-specific product image keyword]"  
          },
          "price": {"value": "[Price or Call for Quote]", "style": {}},
          "category": {"value": "[Product Category]", "style": {}}
        }
      ]
    },
    Testimonials: {
      "sectionTitle": {
        "value": "What Our Customers Say",
        "style": {}
      },
      "subtitle": {
        "value": "[Page-specific testimonial description]",
        "style": {}
      },
      "testimonials": [
        {
          "name": {"value": "[Customer Name]", "style": {}},
          "role": {"value": "[Customer Role/Title]", "style": {}},
          "content": {"value": "[Testimonial Quote]", "style": {}},
          "rating": {"value": 5, "style": {}},
          "avatar": {
            "value": "professional business person portrait",
            "alt": {"value": "[Customer Name] testimonial photo", "style": {}},
            "style": {},
            "keyword": "[category-specific testimonial image keyword]"
          }
        }
      ]
    },
    Footer: {
      "companyName": {
        "value": "[Business Name]",
        "style": {}
      },
      "description": {
        "value": "[Brief company description or tagline]",
        "style": {}
      },
      "contactInfo": {
        "address": {"value": "[Business Address]", "style": {}},
        "phone": {"value": "[Phone Number]", "style": {}},
        "email": {"value": "[Email Address]", "style": {}}
      },
      "quickLinks": [
        {"value": "Home", "href": "#home", "style": {}},
        {"value": "About", "href": "#about", "style": {}},
        {"value": "Services", "href": "#services", "style": {}},
        {"value": "Contact", "href": "#contact", "style": {}}
      ],
      "socialLinks": [
        {"platform": "Facebook", "icon": "📘", "style": {}},
        {"platform": "Instagram", "icon": "📷", "style": {}},
        {"platform": "Twitter", "icon": "🐦", "style": {}}
      ],
      "copyright": {
        "value": "© 2024 [Business Name]. All rights reserved.",
        "style": {}
      }
    },
    Contact: {
      "sectionTitle": {
        "value": "Get In Touch",
        "style": {}
      },
      "description": {
        "value": "We'd love to hear from you! Send us a message and we'll respond as soon as possible.",
        "style": {}
      },
      "formFields": {
        "name": {
          "label": {"value": "Full Name", "style": {}},
          "placeholder": {"value": "Enter your full name", "style": {}},
          "required": true
        },
        "email": {
          "label": {"value": "Email Address", "style": {}},
          "placeholder": {"value": "Enter your email", "style": {}},
          "required": true
        },
        "phone": {
          "label": {"value": "Phone Number", "style": {}},
          "placeholder": {"value": "Enter your phone number", "style": {}},
          "required": false
        },
        "message": {
          "label": {"value": "Message", "style": {}},
          "placeholder": {"value": "Tell us how we can help you...", "style": {}},
          "required": true
        }
      },
      "submitButton": {
        "value": "Send Message",
        "style": {}
      },
      "successMessage": {
        "value": "Thank you! Your message has been sent successfully.",
        "style": {}
      },
      "errorMessage": {
        "value": "Sorry, there was an error sending your message. Please try again.",
        "style": {}
      }
    }
  },
  contentDistributionStrategy: {
    homePage: {
      Hero: "Main value proposition and primary CTA",
      About: "Brief company overview (2-3 sentences)",
      Projects: "EXACTLY 6 featured products/services (MANDATORY - must be 6 items)",
      Testimonials: "EXACTLY 4 top customer reviews (MANDATORY - must be 4 items)"
    },
    aboutPage: {
      Hero: "Company story and mission",
      About: "Detailed company history, team, values, process",
      Testimonials: "Detailed customer success stories and case studies"
    },
    servicesPage: {
      Hero: "Service overview and benefits",
      Projects: "Complete service/product catalog (6 items)",
      About: "Service methodology, process, guarantees"
    },
    contactPage: {
      Hero: "Contact information and availability",
      Contact: "Contact form with name, email, phone, and message fields",
      About: "Why choose us, next steps, process"
    }
  }
};

module.exports = template1Schema; 
// Common reusable patterns
const $ = {};
$.style = {};
$.fonts = { primary: "Inter, sans-serif", secondary: "Georgia, serif" };
$.colors = { primary: "[Primary color]", secondary: "[Secondary color]", background: "[Background color]", foreground: "[Text color]", accent: "[Accent color]" };
$.extraStyles = { colors: $.colors, extraColors: {}, fonts: $.fonts };
$.img = "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
$.val = (v) => ({ value: v, style: $.style });
$.image = (keyword) => ({ value: $.img, alt: $.val("[Alt text]"), style: $.style, keyword });
$.icon = (cls) => ({ value: cls, style: $.style, type: "fontawesome", library: "fas" });
$.action = (type, target, name) => ({ type, name: name || "[Action]", target, options: {} });
$.navAction = (target) => $.action("navigate_to_page", target);
$.scrollAction = (target) => $.action("scroll_to_component", target);

const template2Schema = {
  templateId: "template2",
  availableComponents: [
    { name: "Navbar", description: "Navigation bar with logo, brand name, menu items, and green social media icons" },
    { name: "Hero", description: "Hero section with headline, highlighted text, description, buttons, main image, client stats card, and background pattern" },
    { name: "About", description: "About section with section title, main title, highlighted text, description (max 17 words), experience details (max 2 words each), profile info, feature cards with separators, and main image" },
    { name: "Services", description: "Services section with section title, main title, highlighted text, see all button, services array (exactly 4 cards), and left image with equal height layout" },
    { name: "Whatwedo", description: "Features showcase with section title, main title, highlighted text, description, discover button, image grid, floating client card, and feature highlight section" },
    { name: "Howitworks", description: "Process steps with section title, description, steps array, and image" },
    { name: "KeyFacts", description: "Statistics and facts with section title, main title, highlighted text, consultation text, statistics array, and image" },
    { name: "LatestBlog", description: "Blog posts showcase with section title, main title, highlighted text, see all button, and blog posts array (exactly 3 posts) with transparent card layout" },
    { name: "WhyChooseUs", description: "Why choose us section with section title, main title, highlighted text, contact button, features array, center image, and social media icons" },
    { name: "Testimonials", description: "Customer testimonials with section title, main title, highlighted text, all testimonial button, and testimonials array (exactly 3 cards) with separator lines and  follower counts" },
    { name: "Footer", description: "Footer with headline, highlighted text, email placeholder, quick links, services links, support links, brand name, social media icons, and copyright text" },
    { name: "Contact", description: "Contact form with name, email, phone, and message fields" }
  ],
  multiPageStructure: [
    { page: "Home", components: ["Navbar", "Hero", "About", "Services", "Whatwedo", "Howitworks", "KeyFacts", "Testimonials", "Footer"] },
    { page: "About", components: ["Navbar", "About", "Footer"] },
    { page: "Services", components: ["Navbar", "Services", "Footer"] },
    { page: "Blog", components: ["Navbar", "LatestBlog", "Footer"] },
    { page: "Contact", components: ["Navbar", "WhyChooseUs", "Contact", "Footer"] }
  ],
  componentDataStructures: {
    Navbar: {
      isEditMode: false,
      navItems: [
        {value: "Home", href: "#home", style: $.style},
        {value: "About", href: "#about", style: $.style},
        {value: "Services", href: "#services", style: $.style},
        {value: "Contact", href: "#contact", style: $.style}
      ],
      ctaButton: $.val("[Call to Action]"),
      extraStyles: { colors: {}, extraColors: {}, fonts: $.fonts }
    },
    Contact: {
      sectionTitle: $.val("CONTACT US"),
      mainTitle: $.val("Get in "),
      highlightedText: $.val("touch"),
      titleEnd: $.val(" with us"),
      description: $.val("Connect with our team for tailored social media marketing solutions that elevate your brand, engage your audience, and drive results."),
      formFields: {
        firstName: { label: $.val("First name"), placeholder: $.val("First name"), required: true },
        lastName: { label: $.val("Last name"), placeholder: $.val("Last name"), required: true },
        mobileNumber: { label: $.val("Enter your mobile no."), placeholder: $.val("Enter your mobile no."), required: true },
        email: { label: $.val("Enter your e-mail"), placeholder: $.val("Enter your e-mail"), required: true },
        message: { label: $.val("Write message..."), placeholder: $.val("Write message..."), required: true }
      },
      submitButton: $.val("Submit Message"),
      sectionBackground: { value: "#000000", style: { backgroundColor: "#000000" } },
      extraStyles: { colors: { primary: "#9EF01A", secondary: "#4ecdc4", background: "#000000", foreground: "#FFFFFF", accent: "#9EF01A" }, extraColors: {}, fonts: $.fonts }
    },
    Hero: {
      headline: $.val("[Page-specific headline]"),
      highlightedText: $.val("[Highlighted text portion]"),
      description: $.val("[Page-specific supporting description]"),
      primaryButton: { ...$.val("[Primary button text]"), action: $.scrollAction("[Target component ID]") },
      secondaryButton: { ...$.val("[Secondary button text]"), action: $.scrollAction("[Target component ID]") },
      mainImage: $.image("[page and category-specific hero image keyword]"),
      clientCount: $.val("[Number]+"),
      clientLabel: $.val("[Client label text]"),
      sectionBackground: $.val("[Background color]"),
      extraStyles: $.extraStyles
    },
    About: {
      sectionTitle: $.val("[Page-appropriate section title]"),
      mainTitle: $.val("[Main title text]"),
      highlightedText: $.val("[Highlighted text portion]"),
      description: $.val("[Page-specific detailed description - max 17 words]"),
      experienceYears: $.val("[Years of experience]+"),
      experienceText: $.val("[Experience description - max 2 words]"),
      experienceSubtext: $.val("[Experience subtext - max 2 words]"),
      moreAboutButton: $.val("[More About button text]"),
      profileName: $.val("[Profile person name]"),
      profileTitle: $.val("[Profile person title]"),
      features: Array(3).fill().map(() => ({
        icon: $.icon("[Font Awesome class]"),
        title: $.val("[Feature title - max 4 words]"),
        description: $.val("[Feature description - max 3 words]")
      })),
      profileImage: $.image("[page and category-specific profile image keyword]"),
      image: $.image("[page and category-specific about image keyword]"),
      sectionBackground: $.val("[Background color]"),
      extraStyles: $.extraStyles
    },
    Services: {
      sectionTitle: $.val("[Page-appropriate section title]"),
      mainTitle: $.val("[Main title text]"),
      highlightedText: $.val("[Highlighted text portion]"),
      seeAllButton: { ...$.val("[See All button text]"), action: $.navAction("[Target page path]") },
      services: Array(4).fill().map(() => ({
        icon: $.icon("[Font Awesome class]"),
        title: $.val("[Service Title - concise heading]"),
        description: $.val("[Service Description]"),
        readMoreText: { ...$.val("[Read More text]"), action: $.navAction("[Target page path]") }
      })),
      image: $.image("[page and category-specific services image keyword]"),
      sectionBackground: $.val("[Background color]"),
      extraStyles: $.extraStyles
    },
    Whatwedo: {
      sectionTitle: $.val("[Page-appropriate section title]"),
      mainTitle: $.val("[Main title text]"),
      highlightedText: $.val("[Highlighted text portion]"),
      titleEnd: $.val("[Title ending text]"),
      description: $.val("[Page-specific detailed description]"),
      featureTitle: $.val("[Feature section title]"),
      discoverButton: { ...$.val("[Discover button text]"), action: $.scrollAction("[Target component ID]") },
      mainImage: $.image("[page and category-specific mainImage keyword]"),
      topRightImage: $.image("[page and category-specific topRightImage keyword]"),
      bottomRightImage: $.image("[page and category-specific bottomRightImage keyword]"),
      satisfiedClients: $.val("[Number]+"),
      clientsLabel: $.val("[Clients label text]"),
      clientsSubtext: $.val("[Clients subtext]"),
      features: [{ title: $.val("[Feature Title]"), description: $.val("[Feature Description]") }],
      sectionBackground: $.val("[Background color]"),
      extraStyles: $.extraStyles
    },
    Howitworks: {
      sectionTitle: $.val("[Page-appropriate section title]"),
      description: $.val("[Page-specific description]"),
      steps: [{
        stepNumber: $.val("[Step number]"),
        title: $.val("[Step Title]"),
        description: $.val("[Step Description]"),
        icon: { value: "[SVG path or icon code]", style: $.style, type: "svg" }
      }],
      image: $.image("[page and category-specific image keyword]"),
      fontAwesome: $.val("[FontAwesome class]"),
      circularButton: { action: $.scrollAction("[Target component ID]") },
      extraStyles: $.extraStyles
    },
    KeyFacts: {
      sectionTitle: $.val("[Page-appropriate section title]"),
      mainTitle: $.val("[Main title text]"),
      highlightedText: $.val("[Highlighted text portion]"),
      consultationText: { ...$.val("[Consultation text]"), action: $.navAction("[Target page path]") },
      statistics: Array(4).fill().map(() => ({
        number: $.val("[Statistic number]"),
        description: $.val("[Statistic description]")
      })),
      leftImage: $.image("[page and category-specific image keyword]"),
      sectionBackground: $.val("[Background color]"),
      extraStyles: $.extraStyles
    },
    LatestBlog: {
      sectionTitle: $.val("[Page-appropriate section title]"),
      mainTitle: $.val("[Main title text]"),
      highlightedText: $.val("[Highlighted text portion]"),
      seeAllButton: { ...$.val("[See All button text]"), action: $.navAction("[Target page path]") },
      blogPosts: Array(3).fill().map(() => ({
        image: $.image("[page and category-specific blog image keyword]"),
        title: $.val("[Blog Post Title - concise heading]"),
        readMoreText: { ...$.val("[Read More text]"), action: $.navAction("[Target page path]") }
      })),
      sectionBackground: $.val("[Background color]"),
      extraStyles: $.extraStyles
    },
    WhyChooseUs: {
      sectionTitle: $.val("[Page-appropriate section title]"),
      mainTitle: $.val("[Main title text]"),
      highlightedText: $.val("[Highlighted text portion]"),
      contactButton: { ...$.val("[Contact button text]"), action: $.navAction("[Target page path]") },
      features: Array(4).fill().map(() => ({
        title: $.val("[Feature Title]"),
        description: $.val("[Feature Description]")
      })),
      centerImage: $.image("[page and category-specific center image keyword]"),
      socialMediaIcons: [{
        platform: "[Social Platform]",
        icon: "[Icon code]",
        style: $.style,
        action: { type: "open_url", name: "[Social Media Link action name]", target: "[Social media platform URL]", options: { newTab: true } }
      }],
      sectionBackground: $.val("[Background color]"),
      extraStyles: $.extraStyles
    },
    Testimonials: {
      sectionTitle: $.val("[Page-appropriate section title]"),
      mainTitle: $.val("[Main title text]"),
      highlightedText: $.val("[Highlighted text portion]"),
      titleEnd: $.val("[Title ending text]"),
      allTestimonialButton: $.val("[All Testimonial button text]"),
      testimonials: Array(3).fill().map(() => ({
        quote: $.val("[Testimonial Quote]"),
        clientName: $.val("[Client Name]"),
        clientTitle: $.val("[Client Title]"),
        clientImage: $.image("[page and category-specific client image keyword]"),
        instagramFollowers: $.val("[Number] k"),
        instagramLabel: $.val("[Instagram label text]")
      })),
      sectionBackground: $.val("[Background color]"),
      extraStyles: $.extraStyles
    },
    Footer: {
      headline: $.val("[Footer headline text]"),
      highlightedText: $.val("[Highlighted text portion]"),
      emailPlaceholder: $.val("[Email placeholder text]"),
      quickLinksTitle: $.val("[Quick Links title]"),
      servicesTitle: $.val("[Services title]"),
      supportTitle: $.val("[Support title]"),
      quickLinks: [
        {value: "Home", href: "#home", style: $.style, action: $.navAction("/")},
        {value: "About", href: "#about", style: $.style, action: $.navAction("/about")},
        {value: "Services", href: "#services", style: $.style, action: $.scrollAction("services")},
        {value: "Contact", href: "#contact", style: $.style, action: $.navAction("/contact")}
      ],
      servicesLinks: Array(4).fill().map((_, i) => ({
        value: i < 2 ? `[Service Link ${i+1}]` : `Service Link ${i+1}`,
        href: `#service${i+1}`,
        style: $.style,
        action: $.scrollAction("services")
      })),
      supportLinks: [
        {value: "Help", href: "#help", style: $.style, action: $.navAction("/help")},
        {value: "Privacy Policy", href: "#privacy", style: $.style, action: $.navAction("/privacy")},
        {value: "Terms & Conditions", href: "#terms", style: $.style, action: $.navAction("/terms")},
        {value: "Contact Us", href: "#contact", style: $.style, action: $.navAction("/contact")}
      ],
      brandName: $.val("[Business Name]"),
      socialMediaIcons: [{
        platform: "[Social Platform]",
        icon: "[Icon code]",
        style: $.style,
        action: { type: "open_url", name: "[Social Media Link action name]", target: "[Social media platform URL]", options: { newTab: true } }
      }],
      copyrightText: $.val("© 2024 [Business Name]. All rights reserved."),
      extraStyles: $.extraStyles
    }
  },
  contentDistributionStrategy: {
    homePage: {
      Hero: "Main value proposition with headline, highlighted text, and primary CTA",
      About: "Company overview with experience details (max 2 words each) and profile, description max 17 words",
      Services: "Service offerings with icons and descriptions (EXACTLY 4 cards - MANDATORY)",
      Whatwedo: "Features showcase with images and descriptions",
      Howitworks: "3-step process with icons and descriptions",
      KeyFacts: "Statistics and facts with consultation text",
      Testimonials: "EXACTLY 3 top customer reviews (MANDATORY - must be 3 items)"
    },
    aboutPage: { Navbar: "", About: "", Footer: "" },
    servicesPage: {
      Hero: "Service overview and benefits with headline and highlighted text",
      Services: "Complete service catalog with icons and descriptions (exactly 4 cards)",
      Howitworks: "Service process with steps and icons",
      KeyFacts: "Service statistics and facts"
    },
    contactPage: { Navbar: "", WhyChooseUs: "Why choose us features with center image and social media icons", Contact: "", Footer: "" }
  },
  criticalComponentRequirements: {
    Services: "MUST contain exactly 4 service cards (ALL pages)",
    Testimonials: "MUST contain exactly 3 testimonial cards (ALL pages)",
    LatestBlog: "MUST contain exactly 3 blog posts (ALL pages)",
    AboutDescription: "MUST NOT exceed 17 words",
    AboutExperienceDetails: "MUST NOT exceed 2 words each",
    ComponentHeadings: "should be concise and not contain too many words",
    ServicesSectionTitles: "sectionTitle and mainTitle should be maximum 4 words each"
  },
  mandatoryComponentInclusion: {
    HomePage: ["Navbar", "Hero", "About", "Services", "Whatwedo", "Howitworks", "KeyFacts", "Testimonials", "Footer"],
    AboutPage: ["Navbar", "About", "Footer"],
    ServicesPage: ["Navbar", "Services", "Footer"],
    ContactPage: ["Navbar", "WhyChooseUs", "Contact", "Footer"]
  }
};

module.exports = template2Schema;

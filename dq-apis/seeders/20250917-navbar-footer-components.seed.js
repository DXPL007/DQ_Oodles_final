"use strict";

module.exports = {
  async up(queryInterface) {
    // Define all required components for both templates
    const components = [
      // Template1 components
      { name: "Navbar", template_id: "template1" },
      { name: "Footer", template_id: "template1" },
      { name: "Hero", template_id: "template1" },
      { name: "About", template_id: "template1" },
      { name: "Projects", template_id: "template1" },
      { name: "Testimonials", template_id: "template1" },
      { name: "Contact", template_id: "template1" },
      
      // Template2 components
      { name: "Navbar", template_id: "template2" },
      { name: "Footer", template_id: "template2" },
      { name: "Hero", template_id: "template2" },
      { name: "About", template_id: "template2" },
      { name: "Services", template_id: "template2" },
      { name: "Whatwedo", template_id: "template2" },
      { name: "Howitworks", template_id: "template2" },
      { name: "KeyFacts", template_id: "template2" },
      { name: "Testimonials", template_id: "template2" },
      { name: "LatestBlog", template_id: "template2" },
      { name: "WhyChooseUs", template_id: "template2" },
      { name: "Contact", template_id: "template2" }
    ];

    for (const component of components) {
      // Check if component already exists
      const [rows] = await queryInterface.sequelize.query(
        "SELECT id FROM components WHERE LOWER(name) = LOWER(:name) AND template_id = :template_id LIMIT 1",
        { 
          replacements: { 
            name: component.name, 
            template_id: component.template_id 
          } 
        }
      );

      if (!rows || !rows.length) {
        console.log(`Creating component: ${component.name} for ${component.template_id}`);
        await queryInterface.bulkInsert("components", [
          {
            name: component.name,
            template_id: component.template_id,
            props_schema: JSON.stringify({}), // Required field - empty schema for now
            created_at: new Date()
          }
        ], {});
      } else {
        console.log(`Component already exists: ${component.name} for ${component.template_id}`);
      }
    }
  },

  async down(queryInterface) {
    // Remove the components we added
    const componentNames = [
      "Navbar", "Footer", "Hero", "About", "Projects", "Testimonials", "Contact",
      "Services", "Whatwedo", "Howitworks", "KeyFacts", "LatestBlog", "WhyChooseUs"
    ];
    
    await queryInterface.bulkDelete("components", {
      name: componentNames,
      template_id: ["template1", "template2"]
    }, {});
  }
};
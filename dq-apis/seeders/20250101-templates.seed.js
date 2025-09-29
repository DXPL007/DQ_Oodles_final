"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    
    // Define the templates that components reference
    const templates = [
      {
        id: "template1",
        name: "Portfolio Template",
        description: "A modern portfolio template with hero, about, projects, testimonials, and contact sections",
        tags: JSON.stringify(["portfolio", "personal", "creative"]),
        author: "Digital Qubes",
        preview_image: null,
        created_at: now
      },
      {
        id: "template2", 
        name: "Business Template",
        description: "A professional business template with services, what we do, how it works, and key facts sections",
        tags: JSON.stringify(["business", "corporate", "professional"]),
        author: "Digital Qubes", 
        preview_image: null,
        created_at: now
      }
    ];

    for (const template of templates) {
      // Check if template already exists
      const [rows] = await queryInterface.sequelize.query(
        "SELECT id FROM templates WHERE id = :id LIMIT 1",
        { 
          replacements: { id: template.id } 
        }
      );

      if (!rows || !rows.length) {
        console.log(`Creating template: ${template.id} - ${template.name}`);
        await queryInterface.bulkInsert("templates", [template], {});
      } else {
        console.log(`Template already exists: ${template.id}`);
      }
    }
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("templates", {
      id: ["template1", "template2"]
    }, {});
  }
};
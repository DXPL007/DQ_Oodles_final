"use strict";

module.exports = {
  async up (queryInterface, Sequelize) {
    const now = new Date();
    const names = [
      "HeroSection","ServicesSection","AboutSection","MarqueeSection",
      "TestimonialsSection","ProjectsSection","NewsletterSection",
      "NewsSection","TeamSection","ContactSection"
    ];

    // idempotent insert by name (case-insensitive)
    for (const name of names) {
      const [rows] = await queryInterface.sequelize.query(
        "SELECT id FROM components WHERE LOWER(name)=LOWER(:name) LIMIT 1",
        { replacements: { name } }
      );
      if (!rows || !rows.length) {
        await queryInterface.bulkInsert("components", [
          { name, createdAt: now, updatedAt: now }
        ], {});
      }
    }
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("components", {
      name: [
        "HeroSection","ServicesSection","AboutSection","MarqueeSection",
        "TestimonialsSection","ProjectsSection","NewsletterSection",
        "NewsSection","TeamSection","ContactSection"
      ]
    }, {});
  }
};

"use strict";

module.exports = {
  async up (queryInterface) {
    const names = [
      "HeroSection","ServicesSection","AboutSection","MarqueeSection",
      "TestimonialsSection","ProjectsSection","NewsletterSection",
      "NewsSection","TeamSection","ContactSection"
    ];
    for (const name of names) {
      const [rows] = await queryInterface.sequelize.query(
        "SELECT id FROM components WHERE LOWER(name)=LOWER(:name) LIMIT 1",
        { replacements: { name } }
      );
      if (!rows || !rows.length) {
        await queryInterface.bulkInsert("components", [{ name }], {});
      }
    }
  },
  async down (queryInterface) {
    await queryInterface.bulkDelete("components", {
      name: [
        "HeroSection","ServicesSection","AboutSection","MarqueeSection",
        "TestimonialsSection","ProjectsSection","NewsletterSection",
        "NewsSection","TeamSection","ContactSection"
      ]
    }, {});
  }
};

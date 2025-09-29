const { Sequelize } = require('sequelize');
const pg = require('pg');

// Database connection
const sequelize = new Sequelize('postgres://postgres:postgres@localhost:5433/dqdb', {
  dialectModule: pg,
  dialect: 'postgres',
  logging: false
});

async function updateComponentsTemplateId() {
  try {
    console.log('🔄 Updating existing components with template_id...');
    
    // Update all components that don't have template_id to use 'template1'
    const [results] = await sequelize.query(`
      UPDATE components 
      SET template_id = 'template1' 
      WHERE template_id IS NULL
    `);
    
    console.log(`✅ Updated ${results} components with template_id = 'template1'`);
    
    // Verify the update
    const [count] = await sequelize.query(`
      SELECT COUNT(*) as count FROM components WHERE template_id IS NULL
    `);
    
    console.log(`📊 Components without template_id: ${count[0].count}`);
    
    await sequelize.close();
    console.log('✅ Migration completed successfully!');
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

updateComponentsTemplateId();

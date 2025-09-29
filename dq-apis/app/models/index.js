const fs = require('fs')
const path = require('path')
const pg = require('pg')
const Sequelize = require('sequelize')
require('dotenv').config()

const chalk = require('chalk');
// const { FORCE } = require('sequelize/lib/index-hints')
const DB_URL = process.env.DB_URL || `postgres://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`;
console.log(DB_URL)
const sequelize = new Sequelize(DB_URL, {
  // host: process.env.DB_HOST,
  // port: process.env.DB_PORT,
  dialectModule: pg,
  dialect: 'postgres',
  operatorsAliases: 0,
  dialectOptions: {
    ssl: false
  },
  logging: (msg) => {
    // console.log(chalk.gray(`Sequelize Log: ${msg}`));
  },
  hooks: {
    beforeDefine: function (attributes, options) {
      const prefix = process.env.DB_TABLE_PREFIX || 'public';
      options.schema = prefix;
      if (!options.tableName && options.name && options.name.plural) {
        options.tableName = options.name.plural;
      }
    }
  },
});


const db = {
  sequelize: sequelize,
  Sequelize: Sequelize,
}

// Automatically load all model files
const basename = path.basename(__filename)
fs.readdirSync(__dirname)
  .filter(file => {
    return (file.indexOf('.') !== 0) &&
      (file !== basename) &&
      (file.slice(-3) === '.js') &&
      !file.includes('.old.') &&
      !file.includes('.legacy.')
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize)

    // Convert kebab-case and snake_case filename to PascalCase model name
    // Remove .old suffix before processing to maintain same model names
    const cleanFileName = file
      .replace('.js', '')
      .replace('.old', '')  // Remove .old suffix
      .replace('.legacy', '')  // Also handle .legacy if used
      .replace('.v1', '')  // Also handle .v1 if used

    const modelName = cleanFileName
      .split(/[-_]/)  // Split on both hyphens AND underscores
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join('')

    db[modelName] = model
  })

// Run associations after all models are loaded
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

module.exports = db;

// Legacy associations - keeping for old models that don't have associate functions yet (.old files)
// db.Project.hasMany(db.Page, { foreignKey: { name: 'project_id', allowNull: true } })
// db.Page.belongsTo(db.Project, { foreignKey: { name: 'project_id', allowNull: true } })

// db.Project.hasMany(db.GlobalBlock, { foreignKey: { name: 'project_id', allowNull: true } })
// db.GlobalBlock.belongsTo(db.Project, { foreignKey: { name: 'project_id', allowNull: true } })

// db.Page.hasMany(db.PageBlock, { foreignKey: { name: 'page_id', allowNull: false } })
// db.PageBlock.belongsTo(db.Page, { foreignKey: { name: 'page_id', allowNull: false } })



async function syncDatabase() {
  if (process.env.NODE_ENV === 'development') {
    console.log(chalk.blue('⚙️  Attempting to sync database schema...'));
    try {
      // Sync tables in dependency order to avoid foreign key constraint errors
      
      // Level 1: Independent tables (no foreign keys)
      console.log(chalk.blue('📋 Syncing independent tables...'));
      if (db.User) await db.User.sync({ alter: true });
      if (db.ComponentCategory) await db.ComponentCategory.sync({ alter: true });
      if (db.TemplateCategory) await db.TemplateCategory.sync({ alter: true });
      if (db.ProjectCategory) await db.ProjectCategory.sync({ alter: true });
      if (db.StockImage) await db.StockImage.sync({ alter: true });
      
      // Level 2: Tables that depend on level 1
      console.log(chalk.blue('📋 Syncing level 2 tables...'));
      if (db.Template) {
        console.log(chalk.blue('  - Syncing Template table...'));
        await db.Template.sync({ alter: true });
      }
      if (db.SecurityToken) await db.SecurityToken.sync({ alter: true });
      if (db.Component) await db.Component.sync({ alter: true });
      
      // Level 3: Tables that depend on level 2 (Project depends on User and Template)
      console.log(chalk.blue('📋 Syncing level 3 tables...'));
      if (db.Project) {
        console.log(chalk.blue('  - Syncing Project table...'));
        await db.Project.sync({ alter: true });
      }
      
      // Level 4: Tables that depend on level 3
      console.log(chalk.blue('📋 Syncing level 4 tables...'));
      if (db.TemplatePage) await db.TemplatePage.sync({ alter: true });
      if (db.ProjectPage) await db.ProjectPage.sync({ alter: true });
      if (db.Media) await db.Media.sync({ alter: true });
      if (db.FormSubmission) await db.FormSubmission.sync({ alter: true });
      
      // Level 5: Junction tables (depend on multiple level 3+ tables)
      console.log(chalk.blue('📋 Syncing junction tables...'));
      if (db.TemplatePageComponent) await db.TemplatePageComponent.sync({ alter: true });
      if (db.ProjectPageComponent) await db.ProjectPageComponent.sync({ alter: true });
      
      console.log(chalk.green('✅ Database sync successful.'));
    } catch (err) {
      console.error(chalk.red('❌ Database sync failed!'));
      console.error(chalk.yellow('Error Message:'), err.message);
      console.error(chalk.yellow('Error Stack:'), err.stack);
      if (err.original) {
        console.error(chalk.yellow('Postgres Original Error:'), err.original);
      }
      if (err.sql) {
        console.error(chalk.yellow('Failed SQL:'), err.sql);
      }
    }
  }
}

module.exports.syncDatabase = syncDatabase;

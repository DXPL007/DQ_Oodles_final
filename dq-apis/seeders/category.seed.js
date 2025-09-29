const { v4: uuidv4 } = require('uuid');
const db = require('../app/models/index.js'); // Import db object from index.js
const chalk = require('chalk');

const CategoryModel = db.ProjectCategory;

// Category seeder function
async function createCategory(Category, categoryData) {
  let category = await Category.findOne({ where: { name: categoryData.name } });
  if (category) {
    await category.update(categoryData);
    console.log(chalk.green('Category updated successfully:'), categoryData.name);
    return category;
  } else {
    const newCategory = await Category.create(categoryData);
    console.log(chalk.green('Category created successfully:'), categoryData.name);
    return newCategory;
  }
}

// Multiple categories seeder function
async function createMultipleCategories(Category, categoriesData = []) {
  const createdCategories = [];
  
  if (categoriesData.length === 0) {
    // Create default categories if no data provided
    const defaultCategories = [
      {
        name: 'Business',
        description: 'Professional business websites and corporate solutions',
        top_picks: true
      },
      {
        name: 'E-commerce',
        description: 'Online stores and shopping websites',
        top_picks: true
      },
      {
        name: 'Portfolio',
        description: 'Personal portfolios and creative showcases',
        top_picks: true
      },
      {
        name: 'Blog',
        description: 'Personal and professional blogs',
        top_picks: false
      },
      {
        name: 'Restaurant',
        description: 'Food and dining establishments',
        top_picks: true
      },
      {
        name: 'Health & Fitness',
        description: 'Healthcare, wellness, and fitness websites',
        top_picks: false
      },
      {
        name: 'Education',
        description: 'Educational institutions and online learning platforms',
        top_picks: false
      },
      {
        name: 'Real Estate',
        description: 'Property listings and real estate agencies',
        top_picks: true
      },
      {
        name: 'Technology',
        description: 'Tech companies and software solutions',
        top_picks: false
      },
      {
        name: 'Creative Arts',
        description: 'Artists, designers, and creative professionals',
        top_picks: false
      },
      {
        name: 'Non-Profit',
        description: 'Charitable organizations and community groups',
        top_picks: false
      },
      {
        name: 'Travel & Tourism',
        description: 'Travel agencies and tourism websites',
        top_picks: false
      }
    ];
    categoriesData = defaultCategories;
  }

  for (const categoryData of categoriesData) {
    try {
      const category = await createCategory(Category, categoryData);
      createdCategories.push(category);
    } catch (error) {
      console.error(chalk.red('Error creating category:'), categoryData.name, error.message);
    }
  }

  return createdCategories;
}

// Main seeding function
async function seedCategories() {
  try {
    console.log(chalk.blue('Starting category seeding...'));
    
    // Create default categories
    const categories = await createMultipleCategories(CategoryModel);
    
    console.log(chalk.green('Category seeding completed successfully.'));
    console.log(chalk.blue('Total categories created/updated:'), categories.length);
    
    return categories;
  } catch (error) {
    console.error(chalk.red('Category seeding failed!'));
    console.error(chalk.yellow('Error Message:'), error.message);
    console.error(chalk.yellow('Error Stack:'), error.stack);
    if (error.original) {
      console.error(chalk.yellow('Postgres Original Error:'), error.original);
    }
    if (error.sql) {
      console.error(chalk.yellow('Failed SQL:'), error.sql);
    }
  } finally {
    // Don't close connection here - let the main app handle it
  }
}

// Export functions for use in other files
module.exports = {
  createCategory,
  createMultipleCategories,
  seedCategories
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedCategories();
}
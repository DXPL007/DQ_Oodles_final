const { Template, TemplateCategory } = require('@app/models');

const create = async (data, options = {}) => {
  // Handle category string to category_id conversion
  if (data.category && typeof data.category === 'string') {
    const categoryId = await findOrCreateCategory(data.category);
    data.category_id = categoryId;
  }
  return Template.create(data, options);
};

const findAll = async (query = {}) => Template.findAll({ where: query });

const findById = async (id) => Template.findByPk(id);

const update = async (id, data, options = {}) => {
  // Handle category string to category_id conversion
  if (data.category && typeof data.category === 'string') {
    const categoryId = await findOrCreateCategory(data.category);
    data.category_id = categoryId;
  }
  const updateOptions = { where: { id }, ...options };
  return Template.update(data, updateOptions);
};

const remove = async (id) => Template.destroy({ where: { id } });

// Helper function to find or create template category
const findOrCreateCategory = async (categoryName) => {
  try {
    // First try to find existing category
    let category = await TemplateCategory.findOne({ 
      where: { name: categoryName } 
    });
    
    // If not found, create new category
    if (!category) {
      category = await TemplateCategory.create({
        name: categoryName,
        description: `Auto-created category for ${categoryName}`
      });
      console.log(`Created new template category: ${categoryName} (ID: ${category.id})`);
    } else {
      console.log(`Found existing template category: ${categoryName} (ID: ${category.id})`);
    }
    
    return category.id;
  } catch (error) {
    console.error(`Error finding/creating category ${categoryName}:`, error.message);
    return null; // Return null if category creation fails
  }
};

module.exports = { create, findAll, findById, update, remove, findOrCreateCategory };
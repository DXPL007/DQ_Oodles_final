const categoryService = require('../services/category.service');
const { createCategory, updateCategory } = require('../validators/category.validator');

exports.create = async (req, res) => {
  const { error } = createCategory.validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, error: error.details.map(d => d.message).join(', ') });
  }
  try {
    const category = await categoryService.create(req.body);
    res.status(201).json({ success: true, data: category });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.findAll = async (req, res) => {
  const categories = await categoryService.findAll();
  res.json({ success: true, data: categories });
};

exports.findById = async (req, res) => {
  const category = await categoryService.findById(req.params.id);
  if (!category) return res.status(404).json({ success: false, error: 'Not found' });
  res.json({ success: true, data: category });
};

exports.update = async (req, res) => {
  const { error } = updateCategory.validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, error: error.details.map(d => d.message).join(', ') });
  }
  await categoryService.update(req.params.id, req.body);
  res.json({ success: true, message: 'Updated' });
};

exports.remove = async (req, res) => {
  await categoryService.remove(req.params.id);
  res.json({ success: true, message: 'Deleted' });
}; 
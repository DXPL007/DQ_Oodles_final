const stockImageService = require('../services/stock_image.service');
const { createStockImage, updateStockImage } = require('../validators/stock_image.validator');

exports.create = async (req, res) => {
  const { error } = createStockImage.validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, error: error.details.map(d => d.message).join(', ') });
  }
  try {
    const stockImage = await stockImageService.create(req.body);
    res.status(201).json({ success: true, data: stockImage });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.findAll = async (req, res) => {
  const query = {};
  if (req.query.category) query.category = req.query.category;
  const stockImages = await stockImageService.findAll(query);
  res.json({ success: true, data: stockImages });
};

exports.findById = async (req, res) => {
  const stockImage = await stockImageService.findById(req.params.id);
  if (!stockImage) return res.status(404).json({ success: false, error: 'Not found' });
  res.json({ success: true, data: stockImage });
};

exports.update = async (req, res) => {
  const { error } = updateStockImage.validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, error: error.details.map(d => d.message).join(', ') });
  }
  await stockImageService.update(req.params.id, req.body);
  res.json({ success: true, message: 'Updated' });
};

exports.remove = async (req, res) => {
  await stockImageService.remove(req.params.id);
  res.json({ success: true, message: 'Deleted' });
}; 
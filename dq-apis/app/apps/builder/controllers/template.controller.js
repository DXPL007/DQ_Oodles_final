const templateService = require('../services/template.service');
const { createTemplate, updateTemplate } = require('../validators/template.validator');

exports.create = async (req, res) => {
  const { error } = createTemplate.validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, error: error.details.map(d => d.message).join(', ') });
  }
  try {
    const template = await templateService.create(req.body);
    res.status(201).json({ success: true, data: template });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.findAll = async (req, res) => {
  const templates = await templateService.findAll();
  res.json({ success: true, data: templates });
};

exports.findById = async (req, res) => {
  const template = await templateService.findById(req.params.id);
  if (!template) return res.status(404).json({ success: false, error: 'Not found' });
  res.json({ success: true, data: template });
};

exports.update = async (req, res) => {
  const { error } = updateTemplate.validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, error: error.details.map(d => d.message).join(', ') });
  }
  await templateService.update(req.params.id, req.body);
  res.json({ success: true, message: 'Updated' });
};

exports.remove = async (req, res) => {
  await templateService.remove(req.params.id);
  res.json({ success: true, message: 'Deleted' });
}; 
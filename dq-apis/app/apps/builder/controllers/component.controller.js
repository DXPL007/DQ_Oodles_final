const componentService = require('../services/component.service');
const { createComponent, updateComponent } = require('../validators/component.validator');

exports.create = async (req, res) => {
  const { error } = createComponent.validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, error: error.details.map(d => d.message).join(', ') });
  }
  try {
    const component = await componentService.create(req.body);
    res.status(201).json({ success: true, data: component });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.findAll = async (req, res) => {
  const components = await componentService.findAll();
  res.json({ success: true, data: components });
};

exports.findById = async (req, res) => {
  const component = await componentService.findById(req.params.id);
  if (!component) return res.status(404).json({ success: false, error: 'Not found' });
  res.json({ success: true, data: component });
};

exports.update = async (req, res) => {
  const { error } = updateComponent.validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, error: error.details.map(d => d.message).join(', ') });
  }
  await componentService.update(req.params.id, req.body);
  res.json({ success: true, message: 'Updated' });
};

exports.remove = async (req, res) => {
  await componentService.remove(req.params.id);
  res.json({ success: true, message: 'Deleted' });
}; 
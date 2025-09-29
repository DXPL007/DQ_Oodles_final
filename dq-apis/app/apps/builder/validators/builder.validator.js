const Joi = require('joi');

const createWholeProject = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  description: Joi.string().min(1).required(),
  category: Joi.string().min(1).required(),
  font_style: Joi.string().valid('minimalistic', 'elegant', 'creative', 'professional').default('professional'),
  template_id: Joi.string().required()
});

module.exports = { createWholeProject };
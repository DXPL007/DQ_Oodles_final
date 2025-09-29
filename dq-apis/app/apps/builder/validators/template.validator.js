const Joi = require('joi');

const createTemplate = Joi.object({
  id: Joi.string().min(1).max(50).required(),
  name: Joi.string().min(1).max(100).required(),
  description: Joi.string().allow(null).allow(''),
  category: Joi.string().max(50).allow(null).allow(''), // For backward compatibility - will be converted to category_id
  category_id: Joi.number().integer().allow(null),
  tags: Joi.array().items(Joi.string()).allow(null),
  author: Joi.string().max(100).allow(null).allow(''),
  preview_image: Joi.string().max(255).allow(null).allow('')
});

const updateTemplate = Joi.object({
  name: Joi.string().min(1).max(100),
  description: Joi.string().allow(null).allow(''),
  category: Joi.string().max(50).allow(null).allow(''), // For backward compatibility - will be converted to category_id
  category_id: Joi.number().integer().allow(null),
  tags: Joi.array().items(Joi.string()).allow(null),
  author: Joi.string().max(100).allow(null).allow(''),
  preview_image: Joi.string().max(255).allow(null).allow('')
});

module.exports = { createTemplate, updateTemplate }; 
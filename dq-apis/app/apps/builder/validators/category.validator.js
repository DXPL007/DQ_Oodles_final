const Joi = require('joi');

const createCategory = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  description: Joi.string().allow('').allow(null)
});

const updateCategory = Joi.object({
  name: Joi.string().min(1).max(100),
  description: Joi.string().allow('').allow(null)
});

module.exports = { createCategory, updateCategory }; 
const Joi = require('joi');

const createPage = Joi.object({
  template_id: Joi.number().integer().required(),
  name: Joi.string().min(1).max(100).required(),
  path: Joi.string().max(255).required(),
  page_components: Joi.array().items(Joi.number().integer()).allow(null)
});

const updatePage = Joi.object({
  template_id: Joi.number().integer(),
  name: Joi.string().min(1).max(100),
  path: Joi.string().max(255),
  page_components: Joi.array().items(Joi.number().integer()).allow(null)
});

module.exports = { createPage, updatePage }; 
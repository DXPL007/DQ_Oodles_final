const Joi = require('joi');

const createComponent = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  instructions: Joi.object().required(),
  data_schema: Joi.object().required(),
  properties_schema: Joi.object().required()
});

const updateComponent = Joi.object({
  name: Joi.string().min(1).max(100),
  instructions: Joi.object(),
  data_schema: Joi.object(),
  properties_schema: Joi.object()
});

module.exports = { createComponent, updateComponent }; 
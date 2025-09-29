const Joi = require('joi');

const createStockImage = Joi.object({
  url: Joi.string().uri().required(),
  category: Joi.string().min(1).max(50).required(),
  title: Joi.string().max(100).allow(''),
  description: Joi.string().allow(''),
});

const updateStockImage = Joi.object({
  url: Joi.string().uri(),
  category: Joi.string().min(1).max(50),
  title: Joi.string().max(100).allow(''),
  description: Joi.string().allow(''),
});

module.exports = { createStockImage, updateStockImage }; 
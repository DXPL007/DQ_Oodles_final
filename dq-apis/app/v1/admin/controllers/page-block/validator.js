const Joi = require('joi');

const createPageBlock = Joi.object({
  page_id: Joi.string().guid({ version: 'uuidv4' }).required(),
  name: Joi.string().required(),
  content: Joi.object().required(),
  display_order: Joi.number().integer().allow(null),
});

const updatePageBlock = Joi.object({
  page_id: Joi.string().guid({ version: 'uuidv4' }).optional(),
  name: Joi.string().optional(),
  content: Joi.object().allow(null, ''),
  display_order: Joi.number().integer().allow(null),
});

const findOnePageBlock = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).required(),
});


const deletePageBlock = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).required(),
});

module.exports = {
  createPageBlock,
  updatePageBlock,
  findOnePageBlock,
  deletePageBlock,
};


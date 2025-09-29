const Joi = require('joi');

const createGlobalBlock = Joi.object({
  project_id: Joi.string().guid({ version: 'uuidv4' }).required(),
  name: Joi.string().required(),
  content: Joi.array().items(Joi.object()).required()
})

const updateGlobalBlock = Joi.object({
  project_id: Joi.string().guid({ version: 'uuidv4' }).optional(),
  name: Joi.string().optional(),
  content: Joi.array().items(Joi.object()).allow(null, ''),
})

const findOneGlobalBlock = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).required(),
})

const deleteGlobalBlock = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).required(),
})

module.exports = {
  createGlobalBlock,
  updateGlobalBlock,
  findOneGlobalBlock,
  deleteGlobalBlock,
};


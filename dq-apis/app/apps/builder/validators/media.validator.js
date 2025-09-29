const Joi = require('joi');

const createMedia = Joi.object({
  user_id: Joi.string().guid({ version: 'uuidv4' }).required(),
  project_id: Joi.string().guid({ version: 'uuidv4' }).required(),
});

const getMedias = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  per_page: Joi.number().integer().min(1).max(100).default(10),
  search: Joi.string().allow(null, ''),
  sortKey: Joi.string().valid('user_id', 'project_id', 'created_by', 'created_at').default('created_at'),
  sortValue: Joi.string().valid('ASC', 'DESC').default('DESC'),
  user_id: Joi.string().guid({ version: 'uuidv4' }).optional(),
  project_id: Joi.string().guid({ version: 'uuidv4' }).optional(),
});

const getMediaById = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).required(),
});

const updateMedia = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).required(),
  user_id: Joi.string().guid({ version: 'uuidv4' }).required(),
  project_id: Joi.string().guid({ version: 'uuidv4' }).required(),
});

const deleteMedia = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).required(),
});

module.exports = {  createMedia,  getMedias,  getMediaById,  updateMedia,  deleteMedia };

const Joi = require('joi');

const createPage = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow(null, ''),
  slug: Joi.string().allow(null, ''),
  seo_title: Joi.string().allow(null, ''),
  seo_description: Joi.string().allow(null, ''),
  seo_keywords: Joi.string().allow(null, ''),
  project_id: Joi.string().guid({ version: 'uuidv4' }).allow(null),
  status: Joi.string().allow(null, ''),
  created_by: Joi.number().integer().allow(null),
  modified_by: Joi.number().integer().allow(null),
});

const findOnePage = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).required(),
});

const updatePage = Joi.object({
  name: Joi.string().optional(),
  description: Joi.string().allow(null, ''),
  slug: Joi.string().allow(null, ''),
  seo_title: Joi.string().allow(null, ''),
  seo_description: Joi.string().allow(null, ''),
  seo_keywords: Joi.string().allow(null, ''),
  project_id: Joi.string().guid({ version: 'uuidv4' }).allow(null),
  status: Joi.string().allow(null, ''),
});

const deletePage = Joi.object({
  project_id: Joi.string().guid({ version: 'uuidv4' }).required(),
  page_id: Joi.string().guid({ version: 'uuidv4' }).required(),
});

module.exports = {createPage, findOnePage, updatePage, deletePage };

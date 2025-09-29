const Joi = require('joi');

const createProject = Joi.object({
  security_code: Joi.string().guid({ version: 'uuidv4' }).required(),
  category_id: Joi.string().guid({ version: 'uuidv4' }).required(),
  font_style: Joi.string().valid('minimalistic', 'elegant', 'creative', 'professional').allow(null, ''),
  name: Joi.string().required(),
  status: Joi.string().valid('draft', 'publish','trash').allow(null, ''),
  description: Joi.string().allow(null, ''),
  domain: Joi.string().allow(null, ''),
  custom_domain: Joi.string().allow(null, ''),
  embed_scripts_head: Joi.string().allow(null, ''),
  embed_scripts_bodystart: Joi.string().allow(null, ''),
  embed_scripts_bodyend: Joi.string().allow(null, ''),

  font_family: Joi.string().optional(), // Allow font_family (e.g., "Arial", "Roboto")
  colors: Joi.object().optional(), // Allow JSON object for colors (e.g., { primary: "#FF0000", secondary: "#00FF00" })
  thread_id: Joi.string().optional(),
});

const updateProject = Joi.object({
  category_id: Joi.string().guid({ version: 'uuidv4' }).optional(),
  font_style: Joi.string().valid('minimalistic', 'elegant', 'creative', 'professional').required(),
  name: Joi.string().required(),
  description: Joi.string().allow(null, ''),
  domain: Joi.string().allow(null, ''),
  custom_domain: Joi.string().allow(null, ''),
  embed_scripts_head: Joi.string().allow(null, ''),
  embed_scripts_bodystart: Joi.string().allow(null, ''),
  embed_scripts_bodyend: Joi.string().allow(null, ''),
  security_code: Joi.string().guid({ version: 'uuidv4' }).required(),
  status: Joi.string().valid('draft', 'publish','trash').allow(null, ''),

  font_family: Joi.string().optional(), // Allow font_family (e.g., "Arial", "Roboto")
  colors: Joi.object().optional(), // Allow JSON object for colors (e.g., { primary: "#FF0000", secondary: "#00FF00" })
  thread_id: Joi.string().optional(),
});

const findOneProject = Joi.object().keys({
	id: Joi.string().guid({ version: 'uuidv4' }).required()
}).options({ allowUnknown: false })

const deleteProject = Joi.object({
	id: Joi.string().guid({ version: 'uuidv4' }).required()
});

module.exports = {
  createProject,
  updateProject,
  findOneProject,
  deleteProject
};

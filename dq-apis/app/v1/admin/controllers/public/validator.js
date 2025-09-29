const Joi = require('joi');

const createProject = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).optional(),
  security_code: Joi.string().guid({ version: 'uuidv4' }).required(),
  category_id: Joi.string().guid({ version: 'uuidv4' }).required(),
  font_style: Joi.string().valid('minimalistic', 'elegant', 'creative', 'professional').required(),
  name: Joi.string().required(),
  description: Joi.string().required(),
});

const updateProject = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).optional(),
  category_id: Joi.string().guid({ version: 'uuidv4' }).required(),
  font_style: Joi.string().valid('minimalistic', 'elegant', 'creative', 'professional').required(),
  name: Joi.string().required(),
  description: Joi.string().required(),
  security_code: Joi.string().guid({ version: 'uuidv4' }).required(),
});

const findOneProject = Joi.object().keys({
    id: Joi.string().guid({ version: 'uuidv4' }).required()
}).options({ allowUnknown: false })

module.exports = {
  createProject,
  updateProject,
  findOneProject
};

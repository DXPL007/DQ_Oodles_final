const Joi = require("joi");

const loginUserValidator = Joi.object().keys({
  email: Joi.string().required(),
  password: Joi.string().required()
}).options({ allowUnknown: false });


exports.loginUserValidator = loginUserValidator;
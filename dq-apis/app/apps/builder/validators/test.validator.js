const Joi = require('joi');

/**
 * Validate test request
 */
const validateTestRequest = (data) => {
  const schema = Joi.object({
    testParam: Joi.string().optional()
  });

  return schema.validateAsync(data);
};

module.exports = {
  validateTestRequest
};
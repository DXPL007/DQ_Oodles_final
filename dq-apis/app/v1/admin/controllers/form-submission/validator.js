const Joi = require('joi');

const createFormSubmission = Joi.object({
  project_id: Joi.string().uuid().required(),
  email: Joi.string().email().optional(), // Keep for backward compatibility
  form_type: Joi.string().valid('newsletter', 'contact', 'inquiry', 'other', 'contact_form').default('newsletter'),
  form_data: Joi.object().when('form_type', {
    switch: [
      {
        is: 'newsletter',
        then: Joi.object({
          email: Joi.string().email().optional(), // Email can be in form_data or root level
          source: Joi.string().optional(),
          timestamp: Joi.string().isoDate().optional(),
        }).optional()
      },
      {
        is: Joi.alternatives().try('contact', 'contact_form', 'inquiry'),
        then: Joi.object({
          firstName: Joi.string().allow('').optional(), // Allow empty strings
          lastName: Joi.string().allow('').optional(), // Allow empty strings
          mobileNumber: Joi.string().allow('').optional(), // Allow empty strings
          email: Joi.string().email().allow('').optional(), // Allow empty strings
          message: Joi.string().allow('').optional(), // Allow empty strings
          name: Joi.string().allow('').optional(), // Allow empty strings for Template 1
          phone: Joi.string().allow('').optional(), // Allow empty strings for Template 1
          source: Joi.string().optional(),
          timestamp: Joi.string().isoDate().optional(),
        }).optional() // Made the whole object optional
      }
    ],
    otherwise: Joi.object({
      email: Joi.string().email().optional(),
      firstName: Joi.string().optional(),
      lastName: Joi.string().optional(),
      mobileNumber: Joi.string().optional(),
      message: Joi.string().optional(),
      source: Joi.string().optional(),
      timestamp: Joi.string().isoDate().optional(),
    }).optional()
  })
}).custom((value, helpers) => {
  // Ensure email exists either in root level or form_data for all form types
  const emailInRoot = value.email;
  const emailInFormData = value.form_data?.email;
  
  if (!emailInRoot && !emailInFormData) {
    return helpers.error('custom.email_required');
  }
  
  return value;
}, 'Email validation').messages({
  'custom.email_required': 'Email is required either in root level or form_data'
});

const findFormSubmissionsByProject = Joi.object({
  projectId: Joi.string().uuid().required(),
});

module.exports = {
  createFormSubmission,
  findFormSubmissionsByProject,
};

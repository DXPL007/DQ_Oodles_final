const Joi = require('joi')

const strongPassword = Joi.string()
	.min(8)
	.regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/)
	.required()
	.messages({
		'string.min': 'Password must be at least {#limit} characters long',
		'string.pattern.base': 'Password must contain at least one lowercase letter, one uppercase letter, one digit, and one special character'
	})

const createUser = Joi.object().keys({
	first_name: Joi.string().required(),
	last_name: Joi.string().required(),
	email: Joi.string().email().required(),
	username: Joi.string()
		.when('role', {
			is: Joi.string().valid('admin', 'employee', 'shopkeeper'),
			then: Joi.string().required(),
			otherwise: Joi.string().allow(null, '')
		}),
	password: strongPassword,
	phone_number: Joi.string().allow(null, '').min(10).max(13).pattern(/^[0-9]+$/),
	status: Joi.string().valid('active', 'suspended', 'deleted').required(),
	role: Joi.string().valid('admin', 'employee', 'shopkeeper', 'customer').required(),
	gender: Joi.string().required(),
}).options({ allowUnknown: false })

const updateUser = Joi.object().keys({
	first_name: Joi.string().required(),
	last_name: Joi.string().required(),
	email: Joi.string().email(),
  phone_number: Joi.string().allow(null, '').min(10).max(13).pattern(/^[0-9]+$/),
	status: Joi.string().valid('active', 'suspended', 'deleted').required(),
	role: Joi.string().valid('admin', 'employee', 'shopkeeper', 'customer').required(),
	gender: Joi.string().valid('male', 'female', 'other').required(),
}).options({ allowUnknown: false })

module.exports = {
	createUser,
	updateUser
}
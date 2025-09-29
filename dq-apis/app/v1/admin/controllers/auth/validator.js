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
	password: strongPassword,
	phone_number: Joi.string().allow(null, '').min(10).max(13).pattern(/^[0-9]+$/),
	status: Joi.string().valid( 'active', 'inactive', 'suspended', 'deleted').allow(null, ''),
	role: Joi.string().valid("super_admin", "admin", "manager").allow(null, ''),
	gender: Joi.string().allow(null, ''),
}).options({ allowUnknown: false })

const loginUser = Joi.object().keys({
	email: Joi.string().required(),
	password: Joi.string().required()
}).options({ allowUnknown: false })

const resetPasswordEmail = Joi.object().keys({
	email: Joi.string().required()
}).options({ allowUnknown: false })

const updatePassword = Joi.object().keys({
	id: Joi.string().guid({ version: 'uuidv4' }).required(),
	key: Joi.string().guid({ version: 'uuidv4' }).required(),
	new_password: strongPassword,
	confirm_password: strongPassword.valid(Joi.ref('new_password'))
}).options({ allowUnknown: false })

const updateProfile = Joi.object().keys({
	first_name: Joi.string().required(),
	last_name: Joi.string().required(),
	email: Joi.string().email().required(),
	phone_number: Joi.string().allow(null, '').min(10).max(13).pattern(/^[0-9]+$/),
	gender: Joi.string().valid('male', 'female', 'other').required(),
}).options({ allowUnknown: false })

const changePassword = Joi.object().keys({
	current_password: Joi.string().required(),
	new_password: strongPassword,
	confirm_password: strongPassword.valid(Joi.ref('new_password'))
}).options({ allowUnknown: false })

const accountValidation = Joi.object().keys({
	id: Joi.string().guid({ version: 'uuidv4' }).required(),
	key: Joi.string().guid({ version: 'uuidv4' }).required()
}).options({ allowUnknown: false })

const resendAccountVerifyLink = Joi.object().keys({
	email: Joi.string().email().required()
}).options({ allowUnknown: false })

module.exports = {
	createUser,
	loginUser,
	resetPasswordEmail,
	accountValidation,
	resendAccountVerifyLink,
	updatePassword,
	updateProfile,
	changePassword
}
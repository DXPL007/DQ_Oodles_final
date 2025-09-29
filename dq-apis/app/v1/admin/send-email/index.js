const nodemailer = require('nodemailer')

/**
 * Send an email using nodemailer with handlebars templating.
 *
 * @param {Object} params - The parameters for sending the email.
 * @param {string} params.email - The recipient's email address.
 * @param {string} params.subject - The subject of the email.
 * @param {string} params.fileName - The filename of the handlebars template.
 * @param {string} params.message - The message content of the email.
 * @param {string} params.otp - The one-time password (OTP) to include in the email.
 * @param {string} params.name - The recipient's name (optional).
 * @param {string} params.link - The link to include in the email.
 * @param {Object} params.res - The response object to handle errors.
 * @returns {void} - The function does not return a value.
 */
exports.sendEmail = async (params) => {
	const hbs = (await import('nodemailer-express-handlebars')).default;

	const path = require('path')

	const transporter = nodemailer.createTransport({
		host: `${process.env.EMAIL_HOST}`,
		port: `${process.env.EMAIL_PORT}`,
		auth: {
			user: `${process.env.EMAIL_USER}`,
			pass: `${process.env.EMAIL_PASSWORD}`
		}
	})

	const viewPath = path.resolve(__dirname, './templates/views/')
	const partialsPath = path.resolve(__dirname, './templates/partials')

	transporter.use('compile', hbs({
		viewEngine: {
			extName: '.handlebars',
			layoutsDir: viewPath,
			defaultLayout: false,
			partialsDir: partialsPath
		},
		viewPath: viewPath,
		extName: '.handlebars'
	}))

	const data = {
		from: `${process.env.EMAIL_FROM}`,
		to: `${params.email}`,
		subject: `${params.subject}`,
		template: `${params.fileName}`,
		message: `${params.message}`,
		html: params.message,
		context: {
			platformName: `${process.env.PLATFORM_NAME}`,
			content: params.message,
			...params.context
		},
		attachments: params.attachments || [],
	}

	transporter.sendMail(data, (error, info) => {
		if (error) {
			console.log('Error in sendMail:', error);
			params.res.status(error.responseCode).send(error)
			return
		}
	})
}

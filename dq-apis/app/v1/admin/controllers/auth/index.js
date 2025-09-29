const { Op } = require('sequelize')
const i18next = require('@app/v1/i18n')
const moment = require('moment')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const { User, SecurityToken, sequelize, Media } = require('@models')
const { sendEmail } = require('@app/v1/admin/send-email')

const {
	handleResponse,
	handleError,
	getMaskedEmail,
	isValidEmail
} = require('@app/v1/utils')

const { loginUser, resetPasswordEmail, updatePassword, updateProfile, changePassword, createUser, accountValidation, resendAccountVerifyLink } = require('./validator')


/**
 * Handle user login
 *
 * @param {Object} req - Express request object containing user login details in the request body
 * @param {Object} res - Express response object used to send the HTTP response back to the client
 * @returns {Promise<void>} - A Promise that resolves when the login process is complete
 * @throws {Error}
 */
exports.login = async (req, res) => {
	const { error } = loginUser.validate(req.body)

	if (error) {
		handleError(error, req, res)
		return
	}

	try {
		const user = await User.findOne({ where: { email: req.body.email } })

		if (user) {
			if (user.status === 'active') {
				const isMatch = await bcrypt.compare(req.body.password, user.password)

				if (isMatch) {
					const token = jwt.sign(
						{ userId: user.id, email: user.email },
						process.env.JWT_ACCESS_TOKEN_SECRET,
						{ expiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRES_IN }
					)

					const refreshToken = jwt.sign(
						{ userId: user.id, email: user.email },
						process.env.JWT_REFRESH_TOKEN_SECRET,
						{ expiresIn: process.env.JWT_REFRESH_TOKEN_EXPIRES_IN }
					)

					handleResponse(res, {
						message: i18next.t('auth.successMessage'),
						access_token: token,
						refresh_token: refreshToken,
						error: false
					})
				} else {
					handleError(i18next.t('auth.incorrectCredentials'), req, res)
				}
			} else if (user.status === 'suspended') {
				handleError(i18next.t('auth.accountSuspended'), req, res)
			} else {
				handleError( i18next.t('auth.verifyAccount'), req, res, { pending_verification: true})
			}
		} else {
			handleError(i18next.t('user.notFound'), req, res)
		}
	} catch (error) {
		handleError(error, req, res)
	}
}

/**
 * Creates a new user.
 *
 * @async
 * @function create
 * @param {Object} req - The request object.
 * @param {Object} req.body - The request body containing the user details.
 * @param {Object} res - The response object.
 * @returns {Promise<void>} - Sends a response back to the client.
 * @throws {Error} If an error occurs during the process, it is handled and a response is sent back to the client.
 */
exports.registerUser = async (req, res) => {
	const { error } = createUser.validate(req.body)

	if (error) {
		handleError(error, req, res)
		return
	}

	try {
		const user = await User.create({ ...req.body, status: 'pending', role: 'admin' })

		const token = await SecurityToken.create({ user_id: user.id, type: 'account_verification', valid_till: moment.utc().add(1, 'month').format() })

		await sendEmail({
			email: user.email,
			subject: `Verify Your Account - ${process.env.PLATFORM_NAME}`,
			fileName: 'account-verify',
			res: res,
			context: {
				name: user.first_name,
				link: `${process.env.FRONTEND_URL}/account-verification?id=${user.id}&key=${token.token}`
			}
		})

		handleResponse(res, { data: user, message: i18next.t('user.createSuccess') })
	} catch (error) {
		handleError(error, req, res)
	}
}

/**
 * Verify the user's account using a token
 *
 * @param {Object} req - Express request object containing the verification token in the request body
 * @param {Object} res - Express response object used to send the HTTP response back to the user
 * @returns {Promise<void>} - A Promise that resolves when the account verification is complete
 * @throws {Error} - Throws an error if there's an issue during the account verification process
 */
exports.accountVerification = async (req, res) => {
	try {
		const { error } = accountValidation.validate(req.body)

		if (error) {
			handleError(error, req, res)
			return
		}

		const token = await SecurityToken.findOne({ where: { user_id: req.body.id, token: req.body.key, type: 'account_verification', valid_till: { [Op.gte]: new Date() } }, raw: true })

		if (token) {
			await User.update({ status: 'active' }, { where: { id: req.body.id } })

			const user = await User.findByPk(req.body.id, { attributes: ['email', 'first_name'] })

			await SecurityToken.destroy({ where: { id: token.id } })

			await sendEmail({
				email: user.email,
				subject: `Welcome to ${process.env.PLATFORM_NAME}`,
				fileName: 'welcome',
				res: res,
				context: {
					name: user.first_name
				}
			})

			handleResponse(res, { message: i18next.t('auth.verificationSuccess') })
		} else {
			handleError(i18next.t('auth.invalidLink'), req, res)
		}
	} catch (error) {
		handleError(error, req, res)
	}
}

/**
 * Resend Account Verification Link
 *
 * This function generates a new Link, validates the request body, and updates the security token for account verification
 * It also sends an email to the user with the new Link
 *
 * @async
 * @param {Object} req - The request object
 * @param {Object} res - The response object
 * @returns {Promise<void>}
 */
exports.resendAccountVerifyLink = async (req, res) => {
	const { error } = resendAccountVerifyLink.validate(req.body)

	if (error) {
		handleError(error, req, res)
		return
	}

	try {
		const user = await User.findOne({ where: { email: req.body.email, status: 'pending' }, raw: true })

		if (user) {
			await SecurityToken.destroy({ where: { user_id: user.id, type: 'account_verification' } })

			const token = await SecurityToken.create({ valid_till: moment.utc().add(1, 'month').format(), type: 'account_verification', user_id: user.id })

			await sendEmail({
				email: user.email,
				subject: `Verify Your Account - ${process.env.PLATFORM_NAME}`,
				fileName: 'account-verify',
				res: res,
				context: {
					name: user.first_name,
					link: `${process.env.FRONTEND_URL}/account-verification?id=${user.id}&key=${token.token}`
				}
			})

			handleResponse(res, { message: i18next.t('auth.resendVerificationLink') })
		} else {
			handleError(i18next.t('auth.alreadyVerifyAccount'), req, res)
		}
	} catch (error) {
		handleError(error, req, res)
	}
}

/**
 * Send a password reset email to the user's registered email address
 *
 * @param {Object} req - Request object containing user email details in the request body
 * @param {Object} res - Response object used to send the HTTP response back to the client
 * @returns {Promise<void>} - A Promise that resolves when the password reset email is sent
 * @throws {Error} - Throws an error if there's an issue during the reset password email process
 */
exports.resetPasswordEmail = async (req, res) => {
	const { error } = resetPasswordEmail.validate(req.body)

	if (error) {
		handleError(error, req, res)
		return
	}

	try {
		const user = await User.findOne({ where: { email: req.body.email }, raw: true })

		if (user) {
			const token = await SecurityToken.create({ user_id: user.id, type: 'reset_password', valid_till: moment.utc().add(15, 'minutes').format() })

			await sendEmail({
				email: user.email,
				subject: `Password Recovery Request - ${process.env.PLATFORM_NAME}`,
				fileName: 'reset-password',
				res: res,
				context: {
					name: user.first_name,
					link: `${process.env.FRONTEND_URL}/reset-password?id=${user.id}&key=${token.token}`
				}
			})

			handleResponse(res, { message: `${i18next.t('auth.passwordRecoveryLink')} ${getMaskedEmail(user.email)}` })
		} else {
			handleError(i18next.t('user.notFound'), req, res)
		}
	} catch (error) {
		handleError(error, req, res)
	}
}

/**
 * Update the password based on the provided token
 *
 * @param {Object} req - Express request object containing user password details in the request body
 * @param {Object} res - Express response object used to send the HTTP response back to the client
 * @returns {Promise<void>} - A Promise that resolves when the password update is complete
 * @throws {Error} - Throws an error if there's an issue during the password update process
 */
exports.updatePassword = async (req, res) => {
	const { error } = updatePassword.validate(req.body)

	if (error) {
		handleError(error, req, res)
		return
	}

	try {
		const token = await SecurityToken.findOne({
			where: {
				token: req.body.key,
				type: 'reset_password',
				user_id: req.body.id,
				valid_till: { [Op.gte]: new Date() }
			},
			raw: true
		})

		if (token) {
			await User.update({ password: req.body.new_password }, { where: { id: req.body.id } })

			const user = await User.findByPk(req.body.id, { attributes: ['email', 'first_name'] })

			await SecurityToken.destroy({ where: { id: token.id } })

			await sendEmail({
				email: user.email,
				subject: `Your Password Has Been Changed - ${process.env.PLATFORM_NAME}`,
				fileName: 'password-changed',
				res: res,
				context: {
					name: user.first_name
				}
			})

			handleResponse(res, { message: i18next.t('auth.passwordChangeSuccessful') })
		} else {
			handleError(i18next.t('auth.invalidLink'), req, res)
		}
	} catch (error) {
		handleError(error, req, res)
	}
}

/**
 * Retrieves details of the authenticated client based on the client ID in the request headers
 *
 * @param {Object} req - Express request object containing the client ID in headers
 * @param {Object} res - Express response object used to send the HTTP response back to the client
 * @returns {Promise<void>} - A Promise that resolves after retrieving and processing the client details
 * @throws {Error} - Throws an error if there's an issue during the retrieval process
 */

exports.me = async (req, res) => {
	try {
		const user = await User.findOne({
			where: { id: req.headers.user_id },
			attributes: {
				exclude: ['password']
			}
		})
		console.log("user>>>>", user);
		

		if (user) {
			const media = await Media.findAll({
				attributes: {
					include: [
						[sequelize.fn('CONCAT', process.env.BACKEND_URL + '/v1/media/', sequelize.col('path')), 'path']
					]
				},
				where: {
					entity_id: user.id,
					entity_type: 'user'
				}
			})

			return handleResponse(res, { data: { ...user.get(), media } })
		}
	} catch (error) {
		handleError(error, req, res)
	}
}

/**
 * Update the profile of the authenticated client
 *
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>} - A promise that resolves when the update is complete
 */
exports.updateProfile = async (req, res) => {
	const { error } = updateProfile.validate(req.body)

	if (error) {
		handleError(error, req, res)
		return
	}

	try {
		await User.update(req.body, { where: { id: req.headers.user_id } })
		handleResponse(res, { message: i18next.t('user.updateProfileSuccess') })
	} catch (err) {
		handleError(err, req, res)
	}
}

/**
 * Deletes the user profile and related data including and media.
 *
 * @async
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 * @returns {Promise<void>} Returns a response indicating profile deletion success or an error if something goes wrong.
 *
 * @throws {Error} Throws an error if any deletion operation fails.
 */
exports.deleteProfile = async (req, res) => {
	const t = await sequelize.transaction()

	try {
		await Media.destroy({ 
			where: { entity_id: req.headers.user_id },
			transaction: t
		})

		await User.destroy({ 
			where: { id: req.headers.user_id },
			transaction: t
		})

		await t.commit()

		handleResponse(res, { message: i18next.t('auth.deleteProfile') })
	} catch (error) {
		await t.rollback()
		handleError(error, req, res)
	}
}


/**
 * Update the password based on the provided token
 *
 * @param {Object} req - Express request object containing user password details in the request body
 * @param {Object} res - Express response object used to send the HTTP response back to the user
 * @returns {Promise<void>} - A Promise that resolves when the password update is complete
 * @throws {Error} - Throws an error if there's an issue during the password update process
 */
exports.changePassword = async (req, res) => {
	const { error } = changePassword.validate(req.body)

	if (error) {
		handleError(error, req, res)
		return
	}

	try {
		const user = await User.findOne({ where: { id: req.headers.user_id }, raw: true })

		const isMatch = await bcrypt.compare(req.body.current_password, user.password)

		if (isMatch) {
			await User.update({ password: req.body.new_password }, { where: { id: req.headers.user_id } })

			await sendEmail({
				email: user.email,
				subject: `Your Password Has Been Changed - ${process.env.PLATFORM_NAME}`,
				fileName: 'password-changed',
				res: res,
				context: {
					name: user.first_name
				}
			})

			handleResponse(res, { message: i18next.t('auth.passwordChangeSuccessful') })
		} else {
			handleError(i18next.t('auth.invalidCurrentPassword'), req, res)
		}
	} catch (error) {
		handleError(error, req, res)
	}
}
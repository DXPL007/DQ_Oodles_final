const { User, sequelize, Media } = require('@app/models')
const { handleResponse, handleError, getPagination, sortingData, buildSearchFilterQuery, getPagingResults, genrateIdNumber } = require('@utils')
const { createUser, updateUser } = require('./validator')
const { sendEmail } = require('@app/v1/admin/send-email')
const i18next = require('@app/v1/i18n')
const { Sequelize } = require('sequelize')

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
exports.create = async (req, res) => {
	const { error } = createUser.validate(req.body)

	if (error) {
		handleError(error, req, res)
		return
	}

	try {
		const result = await User.findAll({
			where: { role: req.body.role },
			order: [[Sequelize.literal("CAST(REGEXP_REPLACE(id_number, '[^0-9]', '', 'g') AS INTEGER)"), 'DESC']],
			limit: 1,
			raw: true
		})

		req.body.id_number = genrateIdNumber(req.body.role, parseInt(result[0].id_number.replace(/\D/g, '')))

		const user = await User.create({ ...req.body, created_by: req.headers.user_id })

		await sendEmail({
			email: user.email,
			subject: `Welcome to ${process.env.PLATFORM_NAME}`,
			fileName: 'welcome',
			res: res,
			context: {
				name: user.first_name
			}
		})

		handleResponse(res, { data: user, message: i18next.t('user.createSuccess') })
	} catch (error) {
		console.log('error', error)

		handleError(error, req, res)
	}
}

/**
 * Retrieves a paginated list of user based on search and filter criteria.
 *
 * @async
 * @function findAll
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 * @returns {Promise<void>} - Sends a paginated list of user back to the client.
 * @throws {Error} If an error occurs during the process, it is handled and a response is sent back to the client.
 */
exports.findAll = (req, res) => {
	try {
		const { page, per_page } = req.query
		const { limit, offset } = getPagination(page, per_page)
		const sortResponse = sortingData(req)

		User.findAndCountAll({
			where: buildSearchFilterQuery(req, ['first_name', 'last_name', 'phone_number1', 'phone_number2', 'email', 'username', 'company_name', 'company_idnumber']),
			order: [[sortResponse.sortKey, sortResponse.sortValue]],
			limit,
			offset
		}).then(async (data) => {
			handleResponse(res, { data: getPagingResults(data, page, limit) })
		}).catch((error) => {
			handleError(error, req, res)
		})
	} catch (error) {
		handleError(error, req, res)
	}
}

/**
 * Controller function to retrieve user details by ID
 *
 * @async
 * @function
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>} - A Promise that resolves when the find and retrieve is complete
 */
exports.findOne = async (req, res) => {
	try {
		const user = await User.findOne({
			where: { id: req.params.id },
			attributes: {
				exclude: ['password']
			}
		})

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

		handleResponse(res, { data: user ? user : {} })
	} catch (error) {
		handleError(error, req, res)
	}
}
/**
 * Controller function to update user details by ID
 *
 * @async
 * @function
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>} - A Promise that resolves when the find and retrieve is complete
 */
exports.update = async (req, res) => {
	const { error } = updateUser.validate(req.body)

	if (error) {
		handleError(error, req, res)
		return
	}

	try {
		const user = await User.findByPk(req.params.id)

		if (user.role != req.body.role) {
			const result = await User.findAll({
				where: { role: req.body.role },
				order: [[Sequelize.literal("CAST(REGEXP_REPLACE(id_number, '[^0-9]', '', 'g') AS INTEGER)"), 'DESC']],
				limit: 1,
				raw: true
			})

			req.body.id_number = genrateIdNumber(req.body.role, parseInt(result[0].id_number.replace(/\D/g, '')))
		}

		User.update({ ...req.body, created_by: req.headers.user_id }, { where: { id: req.params.id } }).then((data) => {
			data[0] === 1 ? handleResponse(res, { message: i18next.t('user.updateSuccess') }) :
				handleError(i18next.t('user.notFound'), req, res)
		}).catch((error) => {
			handleError(error, req, res)
		})
	} catch (error) {
		handleError(error, req, res)
	}
}

/**
 * Controller function to delete a user by its ID
 *
 * @async
 * @function
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
exports.delete = async (req, res) => {
	try {
		User.destroy({ where: { id: req.params.id } }).then(data => {
			data == 1 ? handleResponse(res, { message: i18next.t('user.deleteSuccess') }) :
				handleError(i18next.t('user.notFound'), req, res)
		})
	} catch (error) {
		handleError(error, req, res)
	}
}
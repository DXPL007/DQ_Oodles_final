const { ProjectCategory, sequelize } = require('@app/models')
const { handleResponse, handleError, getPagination, sortingData, buildSearchFilterQuery, getPagingResults } = require('@app/v1/utils')
const { getMediaItems } = require('@app/v1/admin/controllers/media')

/**
 * Retrieves a paginated list of category based on search and filter criteria.
 *
 * @async
 * @function findAll
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 * @returns {Promise<void>} - Sends a paginated list of category back to the client.
 * @throws {Error} If an error occurs during the process, it is handled and a response is sent back to the client.
 */
exports.findAll = (req, res) => {
	try {
		const { page, per_page } = req.query
		const { limit, offset } = getPagination(page, per_page)
		const sortResponse = sortingData(req)

		ProjectCategory.findAndCountAll({
			where: buildSearchFilterQuery(req, ['name', 'description']),
			order: [[sortResponse.sortKey, sortResponse.sortValue]],
			limit,
			offset,
			// attributes: {
			// 	include: [[sequelize.literal(getMediaItems('category.id', 'category')), 'media']]
			// }
		})
			.then(async (data) => {
				handleResponse(res, { data: getPagingResults(data, page, limit) })
			})
			.catch((error) => {
        console.log("error>>>>>",error);
        
				handleError(error, req, res)
			})
	} catch (error) {
    console.log("error>>>>>",error);

		handleError(error, req, res)
	}
}

const { User, Project, Page, GlobalBlock, sequelize, Media } = require('@app/models');
const { getMediaItems } = require('@app/v1/admin/controllers/media');
const { handleResponse, handleError, getPagination, sortingData, buildSearchFilterQuery, getPagingResults, dbTablePrefix } = require('@app/v1/utils');
const { createProject, updateProject, findOneProject } = require('./validator');
const i18next = require('@app/v1/i18n');

/**
 * Creates a new project.
 *
 * @async
 * @function create
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.create = async (req, res) => {

	if (!(req.body.security_code || req.headers.user_id)) {
		return handleError(i18next.t('project.securityCodeRequired'), req, res);
	}

	const { error } = createProject.validate(req.body);
  
	if (error) {
	  handleError(error, req, res);
	  return;
	}
  
	try {
	  const project = await Project.create({
		...req.body,
		user_id: req.headers.user_id
	  });

  
	  handleResponse(res, { data: { project }, message: i18next.t('project.createSuccess') });
	} catch (error) {
	  handleError(error, req, res);
	}
};

/**
 * Retrieves a paginated list of projects based on search and filter criteria.
 *
 * @function findAll
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.findAll = (req, res) => {
	
	try {
		const { page, per_page } = req.query;
		const { limit, offset } = getPagination(page, per_page);
		const sortResponse = sortingData(req);

		Project.findAndCountAll({
			where: buildSearchFilterQuery(req, ['name', 'description']),
			order: [[sortResponse.sortKey, sortResponse.sortValue]],
			limit,
			offset,
			include: [
				{
					model: GlobalBlock,
					required: false
				}
			]
		})
			.then((data) => {
				handleResponse(res, { data: getPagingResults(data, page, limit) });
			})
			.catch((error) => {
				handleError(error, req, res);
			});
	} catch (error) {
		handleError(error, req, res);
	}
};

/**
 * Retrieves project details by ID.
 *
 * @async
 * @function findOne
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.findOne = async (req, res) => {
	const { error } = findOneProject.validate(req.params)

	if (error) {
		handleError(error, req, res)
		return
	}

	try {
		const project = await Project.findByPk(req.params.id, {
			include: [{ model: Page }]
		});

		handleResponse(res, { data: project ? project : {} })
	} catch (error) {
		handleError(error, req, res)
	}
};

/**
 * Updates project details by ID.
 *
 * @async
 * @function update
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.update = async (req, res) => {
	const { error } = updateProject.validate(req.body);

	if (error) {
		handleError(error, req, res);
		return;
	}

	try {
		Project.update(req.body, { where: { id: req.params.id } })
			.then((data) => {
				data[0] === 1 ? handleResponse(res, { message: i18next.t('project.updateSuccess') }) :
					handleError(i18next.t('project.notFound'), req, res);
			})
			.catch((error) => {
				handleError(error, req, res);
			});
	} catch (error) {
		handleError(error, req, res);
	}
};


/**
 * Controller function to delete a project by its ID
 *
 * @async
 * @function
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
exports.delete = async (req, res) => {
	try {
		Project.destroy({
			where: { id: req.params.id }
		}).then(data => {
			data == 1 ? handleResponse(res, { message: i18next.t('project.deleteSuccess') }) :
				handleError(i18next.t('project.notFound'), req, res)
		})
	} catch (error) {
		handleError(error, req, res)
	}
}
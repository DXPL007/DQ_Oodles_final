const { FormSubmission, Project } = require('@app/models');
const { handleResponse, handleError, getPagination, sortingData, buildSearchFilterQuery, getPagingResults } = require('@app/v1/utils');
const { createFormSubmission, findFormSubmissionsByProject } = require('./validator');
const i18next = require('@app/v1/i18n');

/**
 * Creates a new form submission.
 *
 * @async
 * @function create
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.create = async (req, res) => {
  const { error } = createFormSubmission.validate(req.body);
  
  if (error) {
    handleError(error, req, res);
    return;
  }
  
  try {
    // Check if project exists
    const project = await Project.findByPk(req.body.project_id);
    if (!project) {
      return handleError('Project not found', req, res, 404);
    }

    // Get client IP and user agent
    const ip_address = req.ip || req.connection.remoteAddress || req.socket.remoteAddress;
    const user_agent = req.get('User-Agent');

    // Extract email from either root level or form_data
    const email = req.body.email || req.body.form_data?.email;
    
    if (!email) {
      return handleError('Email is required', req, res, 400);
    }

    const formSubmission = await FormSubmission.create({
      ...req.body,
      email: email, // Use extracted email
      ip_address,
      user_agent,
    });

    handleResponse(res, { 
      data: { formSubmission }, 
      message: 'Form submission created successfully' 
    });
  } catch (error) {
    handleError(error, req, res);
  }
};

/**
 * Retrieves form submissions for a specific project.
 *
 * @async
 * @function findByProject
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.findByProject = async (req, res) => {
  const { error } = findFormSubmissionsByProject.validate(req.params);
  
  if (error) {
    handleError(error, req, res);
    return;
  }
  
  try {
    const { page, per_page } = req.query;
    const { limit, offset } = getPagination(page, per_page);
    const sortResponse = sortingData(req);

    const data = await FormSubmission.findAndCountAll({
      where: {
        project_id: req.params.projectId,
        ...buildSearchFilterQuery(req, ['email', 'form_type'])
      },
      order: [[sortResponse.sortKey, sortResponse.sortValue]],
      limit,
      offset,
      include: [
        {
          model: Project,
          as: 'project',
          attributes: ['id', 'name']
        }
      ]
    });

    handleResponse(res, { 
      data: getPagingResults(data, page, limit) 
    });
  } catch (error) {
    handleError(error, req, res);
  }
};

/**
 * Retrieves all form submissions with pagination.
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

    FormSubmission.findAndCountAll({
      where: buildSearchFilterQuery(req, ['email', 'form_type', 'status']),
      order: [[sortResponse.sortKey, sortResponse.sortValue]],
      limit,
      offset,
      include: [
        {
          model: Project,
          as: 'project',
          attributes: ['id', 'name']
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
 * Updates form submission status.
 *
 * @async
 * @function updateStatus
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['active', 'unsubscribed', 'bounced', 'spam'].includes(status)) {
      return handleError('Invalid status', req, res, 400);
    }

    const formSubmission = await FormSubmission.findByPk(id);
    if (!formSubmission) {
      return handleError('Form submission not found', req, res, 404);
    }

    await formSubmission.update({ status });

    handleResponse(res, { 
      data: { formSubmission }, 
      message: 'Form submission status updated successfully' 
    });
  } catch (error) {
    handleError(error, req, res);
  }
};

/**
 * Deletes a form submission.
 *
 * @async
 * @function delete
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const formSubmission = await FormSubmission.findByPk(id);
    if (!formSubmission) {
      return handleError('Form submission not found', req, res, 404);
    }

    await formSubmission.destroy();

    handleResponse(res, { 
      message: 'Form submission deleted successfully' 
    });
  } catch (error) {
    handleError(error, req, res);
  }
};

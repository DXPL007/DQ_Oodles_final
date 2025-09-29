const { FormSubmission } = require('@models');

/**
 * Get form submission counts for multiple projects
 * POST /api/builder/form-counts
 */
exports.getFormCounts = async (req, res) => {
  try {
    const { projectIds } = req.body;
    
    if (!projectIds || !Array.isArray(projectIds)) {
      return res.status(400).json({
        success: false,
        error: 'projectIds array is required'
      });
    }

    const formCounts = {};
    
    // Get form counts for each project
    for (const projectId of projectIds) {
      const count = await FormSubmission.count({
        where: { project_id: projectId }
      });
      formCounts[projectId] = count;
    }

    res.status(200).json({
      success: true,
      data: formCounts
    });
  } catch (error) {
    console.error('Error fetching form counts:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error while fetching form counts'
    });
  }
};

/**
 * Get form submissions for a specific project
 * GET /api/builder/projects/:projectId/form-submissions
 */
exports.getFormSubmissionsByProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { page = 1, per_page = 10 } = req.query;
    
    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(projectId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid project ID format. Must be a valid UUID.'
      });
    }

    const offset = (parseInt(page) - 1) * parseInt(per_page);
    
    // Get form submissions with pagination
    const { count, rows } = await FormSubmission.findAndCountAll({
      where: { project_id: projectId },
      include: [{
        model: require('@models').Project,
        as: 'project',
        attributes: ['id', 'name']
      }],
      order: [['created_at', 'DESC']],
      limit: parseInt(per_page),
      offset: offset
    });

    const totalPages = Math.ceil(count / parseInt(per_page));

    res.status(200).json({
      success: true,
      message: 'Form submissions retrieved successfully',
      data: {
        items: rows,
        pagination: {
          total_items: count,
          per_page: parseInt(per_page),
          total_pages: totalPages,
          current_page: parseInt(page)
        }
      }
    });

  } catch (error) {
    console.error('Error fetching form submissions:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error while fetching form submissions'
    });
  }
};

/**
 * Update form submission status
 * PUT /api/builder/form-submissions/:id/status
 */
exports.updateFormSubmissionStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid form submission ID format. Must be a valid UUID.'
      });
    }

    // Validate status
    const validStatuses = ['active', 'unsubscribed', 'bounced', 'spam'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status. Must be one of: active, unsubscribed, bounced, spam'
      });
    }

    const formSubmission = await FormSubmission.findByPk(id);
    if (!formSubmission) {
      return res.status(404).json({
        success: false,
        error: 'Form submission not found'
      });
    }

    // Update status
    await formSubmission.update({ status });

    res.status(200).json({
      success: true,
      message: 'Form submission status updated successfully',
      data: { formSubmission }
    });

  } catch (error) {
    console.error('Error updating form submission status:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error while updating form submission status'
    });
  }
};

/**
 * Delete form submission
 * DELETE /api/builder/form-submissions/:id
 */
exports.deleteFormSubmission = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid form submission ID format. Must be a valid UUID.'
      });
    }

    const formSubmission = await FormSubmission.findByPk(id);
    if (!formSubmission) {
      return res.status(404).json({
        success: false,
        error: 'Form submission not found'
      });
    }

    // Delete the form submission
    await formSubmission.destroy();

    res.status(200).json({
      success: true,
      message: 'Form submission deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting form submission:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error while deleting form submission'
    });
  }
};

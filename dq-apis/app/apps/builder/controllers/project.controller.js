/**
 * Get all projects (only project details)
 * GET /api/builder/all-projects
 */
exports.getAllProjects = async (req, res) => {
  try {
    const projects = await projectService.getAllProjects();
    res.status(200).json({
      success: true,
      message: 'All projects retrieved successfully',
      data: projects
    });
  } catch (error) {
    console.error('Error fetching all projects:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error while fetching all projects'
    });
  }
};

/**
 * Get current user's projects
 * GET /api/builder/my-projects
 */
exports.getUserProjects = async (req, res) => {
  try {
    const userId = req.user.id;
    const projects = await projectService.getUserProjects(userId);

    res.status(200).json({
      success: true,
      message: 'User projects retrieved successfully',
      data: {
        items: projects,
        pagination: {
          total_items: projects.length,
          per_page: projects.length,
          total_pages: 1,
          current_page: 1
        }
      }
    });
  } catch (error) {
    console.error('Error fetching user projects:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error while fetching user projects'
    });
  }
};
const projectService = require('../services/project.service');

/**
 * Get project details with pages and components
 * GET /api/builder/project/:id
 */
exports.getWholeProjectByID = async (req, res) => {
  try {
    const projectId = req.params.id;

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(projectId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid project ID format. Must be a valid UUID.'
      });
    }

    const result = await projectService.getProjectWithPagesAndComponents(projectId);
   
    res.status(200).json({
      success: true,
      message: 'Project details retrieved successfully',
      data: result
    });

  } catch (error) {
    console.error('Error fetching project details:', error);

    if (error.message === 'Project not found') {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Internal server error while fetching project details'
    });
  }
};

/**
 * Delete a project
 * DELETE /api/builder/projects/:id
 */
exports.deleteProject = async (req, res) => {
  try {
    const projectId = req.params.id;
    const userId = req.user.id;

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(projectId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid project ID format. Must be a valid UUID.'
      });
    }

    // Check if project exists and belongs to user
    const project = await projectService.getProjectById(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    // Check if user owns the project
    if (project.user_id !== userId) {
      return res.status(403).json({
        success: false,
        error: 'You do not have permission to delete this project'
      });
    }

    // Delete the project
    await projectService.deleteProject(projectId);

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting project:', error);

    if (error.message === 'Project not found') {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Internal server error while deleting project'
    });
  }
};

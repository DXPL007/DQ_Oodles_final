const db = require('@models');
const logger = require('@logger');
const { v4: uuidv4 } = require('uuid');

const Project = db.Project;
const ProjectPage = db.ProjectPage;
const ProjectPageComponent = db.ProjectPageComponent;
const Component = db.Component;
const FormSubmission = db.FormSubmission;


const createProject = async (data, userId, transaction = null) => {
  try {
    const projectData = {
      id: uuidv4(),
      security_code: uuidv4(),
      name: data.name,
      description: data.description,
      font_style: data.font_style || 'professional',
      status: 'draft',
      user_id: userId,
      template_id: data.template_id ? data.template_id : "template1", // ✅ use data.template_id
      category: data.category
    };

    const project = await Project.create(projectData, transaction ? { transaction } : {});

    logger.info(`✅ Project created with ID: ${project.id}`);
    return project;

  } catch (error) {
    logger.error('❌ createProject failed', error);
    throw error;
  }
};

/**
 * Get project details with all pages and components
 * @param {string} projectId - UUID of the project
 * @returns {Object} Project with pages and components
 */
const getProjectWithPagesAndComponents = async (projectId) => {
  logger.info(`Fetching project with ID: ${projectId}`);
  try {
    const project = await Project.findOne({
      where: { id: projectId },
      include: [
        {
          model: ProjectPage,
          as: 'pages',   // ✅ matches alias in Project.hasMany
          include: [
            {
              model: ProjectPageComponent,
              as: 'components',  // ✅ matches alias in ProjectPage.hasMany
              include: [
                { model: Component, as: 'component' } // ✅ matches alias in ProjectPageComponent.belongsTo
              ]
            }
          ]
        }
      ]
    });

    return project;
  } catch (err) {
    console.error('❌ getProjectWithPagesAndComponents failed:', err);
    throw err;
  }
};

const getAllProjects = async () => {
  try {
    const projects = await Project.findAll({
      attributes: [
        'id', 'security_code', 'name', 'font_style', 'description', 'status'
      ]
    });
    const projectsWithFormCounts = await Promise.all(
      projects.map(async (p) => {
        const project = p.toJSON();
        const formCount = await FormSubmission.count({ where: { project_id: project.id } });
        return { ...project, form_count: formCount };
      })
    );
    return projectsWithFormCounts;
  } catch (error) {
    throw error;
  }
};

/**
 * Get projects for a specific user
 * @param {string} userId - The user ID to filter projects by
 * @returns {Array} Array of user's projects
 */
const getUserProjects = async (userId) => {
  try {
    const projects = await Project.findAll({
      where: { user_id: userId },
      attributes: [
        'id', 'security_code', 'name', 'font_style', 'description', 'category', 'user_id', 'created_at', 'updated_at', 'template_id'
      ],
      order: [['created_at', 'DESC']]
    });
    return projects.map(p => {
      const project = p.toJSON();
      return {
        ...project,
        status: 'draft' // Default status since it's not in the model
      };
    });
  } catch (error) {
    logger.error('❌ getUserProjects failed:', error);
    throw error;
  }
};

/**
 * Get a single project by ID
 * @param {string} projectId - UUID of the project
 * @returns {Object} Project data
 */
const getProjectById = async (projectId) => {
  try {
    const project = await Project.findOne({
      where: { id: projectId }
    });
    
    if (!project) {
      throw new Error('Project not found');
    }
    
    return project.toJSON();
  } catch (error) {
    logger.error('❌ getProjectById failed:', error);
    throw error;
  }
};

/**
 * Delete a project and all its related data
 * @param {string} projectId - UUID of the project to delete
 * @returns {boolean} Success status
 */
const deleteProject = async (projectId) => {
  try {
    // Start a transaction to ensure all deletions succeed or fail together
    const transaction = await Project.sequelize.transaction();
    
    try {
      // First, get all project pages for this project
      const projectPages = await ProjectPage.findAll({
        where: { project_id: projectId },
        attributes: ['id'],
        transaction
      });
      
      const pageIds = projectPages.map(page => page.id);
      
      // Delete project page components first (using project_page_id)
      if (pageIds.length > 0) {
        await ProjectPageComponent.destroy({
          where: { project_page_id: pageIds },
          transaction
        });
      }
      
      // Delete project pages
      await ProjectPage.destroy({
        where: { project_id: projectId },
        transaction
      });
      
      // Delete form submissions for this project
      await FormSubmission.destroy({
        where: { project_id: projectId },
        transaction
      });
      
      // Finally delete the project itself
      const deletedCount = await Project.destroy({
        where: { id: projectId },
        transaction
      });
      
      if (deletedCount === 0) {
        throw new Error('Project not found');
      }
      
      // Commit the transaction
      await transaction.commit();
      
      logger.info(`✅ Project ${projectId} deleted successfully`);
      return true;
      
    } catch (error) {
      // Rollback the transaction on error
      await transaction.rollback();
      throw error;
    }
    
  } catch (error) {
    logger.error('❌ deleteProject failed:', error);
    throw error;
  }
};

module.exports = {
  getProjectWithPagesAndComponents,
  getAllProjects,
  getUserProjects,
  createProject,
  getProjectById,
  deleteProject
};
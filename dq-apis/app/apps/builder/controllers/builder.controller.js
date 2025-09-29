const builderService = require('../services/builder.service');
const projectService = require('../services/project.service');
const { createWholeProject } = require('../validators/builder.validator');
const db = require('@models');
const Project = db.Project;

exports.createWholeProject = async (req, res) => {
  const { error } = createWholeProject.validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, error: error.details.map(d => d.message).join(', ') });
  }

  const transaction = await Project.sequelize.transaction();

  try {

    const project = await projectService.createProject(req.body, req.user.id, transaction);

    await builderService.cloneTemplateToProject(req.body.template_id, project.id, transaction);

    
    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: {
        project: {
          id: project.id,
          security_code: project.security_code,
          name: project.name,
          description: project.description,
          font_style: project.font_style,
          status: project.status
        }
      }
    });
    await transaction.commit();
  } catch (err) {
    await transaction.rollback();
    console.error('Error creating project:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};
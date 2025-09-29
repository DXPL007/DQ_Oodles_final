const express = require('express');
const router = express.Router();
const { verifyToken } = require('../../common/middlewares/auth.middleware');
const { role, roles } = require('../../common/middlewares/role.middleware');

const testController = require('./controllers/test.controller');
const imageController = require('./controllers/image.controller');
const stockImageController = require('./controllers/stock_image.controller');

const categoryController = require('./controllers/category.controller');
const componentController = require('./controllers/component.controller');
const pageController = require('./controllers/page.controller');
const templateController = require('./controllers/template.controller');
const TemplateSyncController = require('./controllers/template-sync.controller');
const builderController = require('./controllers/builder.controller');
const projectController = require('./controllers/project.controller');

const mediaController = require('./controllers/media.controller');
const formCountController = require('./controllers/form-count.controller');


// All builder routes require authentication
router.use(verifyToken);

// Image search and fetch routes
router.get('/images/search', role(roles.ADMIN, roles.USER), imageController.searchImages);
router.get('/images/:id', role(roles.ADMIN, roles.USER), imageController.getImageById);


router.post('/categories', role(roles.ADMIN, roles.USER), categoryController.create);
router.get('/categories', role(roles.ADMIN, roles.USER), categoryController.findAll);
router.get('/categories/:id', role(roles.ADMIN, roles.USER), categoryController.findById);
router.put('/categories/:id', role(roles.ADMIN, roles.USER), categoryController.update);
router.delete('/categories/:id', role(roles.ADMIN, roles.USER), categoryController.remove);

router.post('/components', role(roles.ADMIN, roles.USER), componentController.create);
router.get('/components', role(roles.ADMIN, roles.USER), componentController.findAll);
router.get('/components/:id', role(roles.ADMIN, roles.USER), componentController.findById);
router.put('/components/:id', role(roles.ADMIN, roles.USER), componentController.update);
router.delete('/components/:id', role(roles.ADMIN, roles.USER), componentController.remove);


router.post('/pages', role(roles.ADMIN, roles.USER), pageController.create);
router.get('/pages', role(roles.ADMIN, roles.USER), pageController.findAll);
router.get('/pages/:id', role(roles.ADMIN, roles.USER), pageController.findById);
router.put('/pages/:id', role(roles.ADMIN, roles.USER), pageController.update);
router.delete('/pages/:id', role(roles.ADMIN, roles.USER), pageController.remove);


router.post('/templates', role(roles.ADMIN, roles.USER), templateController.create);
router.get('/templates', role(roles.ADMIN, roles.USER), templateController.findAll);
router.get('/templates/:id', role(roles.ADMIN, roles.USER), templateController.findById);
router.put('/templates/:id', role(roles.ADMIN, roles.USER), templateController.update);
router.delete('/templates/:id', role(roles.ADMIN, roles.USER), templateController.remove);

// Template sync routes (new clean API)
router.post('/templates/sync', role(roles.ADMIN, roles.USER), TemplateSyncController.syncTemplates);
router.get('/templates/sync/status', role(roles.ADMIN, roles.USER), TemplateSyncController.getSyncStatus);

// Stock Image CRUD
router.post('/stock-images', role(roles.ADMIN, roles.USER), stockImageController.create);
router.get('/stock-images', role(roles.ADMIN, roles.USER), stockImageController.findAll);
router.get('/stock-images/:id', role(roles.ADMIN, roles.USER), stockImageController.findById);
router.put('/stock-images/:id', role(roles.ADMIN, roles.USER), stockImageController.update);
router.delete('/stock-images/:id', role(roles.ADMIN, roles.USER), stockImageController.remove);

router.post('/media', mediaController.upload.array('files', 50), mediaController.uploadMedia);
router.get('/media', mediaController.getAllMedia);
router.get('/media/:id', mediaController.getMedia);


// Routes accessible by both admin and users
router.post('/projects', role(roles.ADMIN, roles.USER), builderController.createWholeProject);

router.get('/projects', role(roles.ADMIN, roles.USER), projectController.getAllProjects);

// User-specific routes
router.get('/my-projects', role(roles.ADMIN, roles.USER), projectController.getUserProjects);
router.post('/form-counts', role(roles.ADMIN, roles.USER), formCountController.getFormCounts);

// Form submissions routes
router.get('/projects/:projectId/form-submissions', role(roles.ADMIN, roles.USER), formCountController.getFormSubmissionsByProject);
router.put('/form-submissions/:id/status', role(roles.ADMIN, roles.USER), formCountController.updateFormSubmissionStatus);
router.delete('/form-submissions/:id', role(roles.ADMIN, roles.USER), formCountController.deleteFormSubmission);

// Admin-only routes 
router.get('/all-projects', role(roles.ADMIN), projectController.getAllProjects);

// Multiple roles can be specified directly
router.get('/getWholeProject/:id', role(roles.ADMIN, roles.USER), projectController.getWholeProjectByID);

// Delete project route
router.delete('/projects/:id', role(roles.ADMIN, roles.USER), projectController.deleteProject);

// Test route (replace with actual endpoints)
router.get('/test', testController.testEndpoint);

module.exports = router;
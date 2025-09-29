var router = require("express").Router();

const {
  Auth,
  Project,
  User,
  ProjectCategory,
  Media,
  Page,
  PageBlock,
  GlobalBlock,
  FormSubmission
} = require("@app/v1/admin/controllers");

module.exports = (app) => {
  //Auth
  router.get("/me", Auth.me);
  router.put("/profile", Auth.updateProfile);
  router.post("/change-password", Auth.changePassword);
	router.delete('/profile', Auth.deleteProfile)

  // Media
  router.post("/media", Media.upload.array("files", 50), Media.uploadMedia);
  router.get("/media", Media.getAllMedia);
  router.get("/media/:id", Media.getMedia);
  router.put("/media/:id", Media.upload.single("file"), Media.updateMedia);
  router.delete("/media/:id", Media.deleteMedia);

  // Projects
  router.post("/projects", Project.create);
  router.get("/projects", Project.findAll);
  router.get("/projects/:id", Project.findOne);
  router.put("/projects/:id", Project.update);
  router.delete("/projects/:id", Project.delete);

  // Form Submissions
  router.post("/form-submissions", FormSubmission.create);
  router.get("/form-submissions", FormSubmission.findAll);
  router.get("/projects/:projectId/form-submissions", FormSubmission.findByProject);
  router.put("/form-submissions/:id/status", FormSubmission.updateStatus);
  router.delete("/form-submissions/:id", FormSubmission.delete);

  // Pages
  router.post("/pages", Page.create);
  router.get("/pages", Page.findAll);
  router.get("/pages/:id", Page.findOne);
  router.put("/pages/:id", Page.update);
  router.delete("/pages/:id", Page.delete);

  // Pages
  router.post("/blocks", PageBlock.create);
  router.get("/blocks", PageBlock.findAll);
  router.put("/blocks/:id", PageBlock.update);
  router.delete("/blocks/:id", PageBlock.delete);

  // Global Blocks
  router.post("/global-blocks", GlobalBlock.create)
  router.get("/global-blocks", GlobalBlock.findAll)
  router.put("/global-blocks/:id", GlobalBlock.update)
  router.delete("/global-blocks/:id", GlobalBlock.delete)

  app.use("/v1", require("@app/v1/admin/middleware"));
  app.use("/v1", router);
};

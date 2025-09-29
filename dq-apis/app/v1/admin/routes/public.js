var router = require("express").Router();

const { Auth, Public, User, ProjectCategory, FormSubmission } = require("@app/v1/admin/controllers");

module.exports = (app) => {
  // Auth
  router.post("/login", Auth.login);
  router.post("/register", Auth.registerUser);
  router.post("/account-verification", Auth.accountVerification);
  router.post("/resend-verification", Auth.resendAccountVerifyLink);
  router.post("/reset-password-email", Auth.resetPasswordEmail);
  router.post("/update-password", Auth.updatePassword);

  // Category
  router.get("/categories", ProjectCategory.findAll);

  // Websites
  router.post("/websites", Public.create);
  router.post("/websites/:id/ai", Public.generateWithAI);
  router.get("/websites", Public.findAll);
  router.get("/websites/:id", Public.findOne);
  router.put("/websites/:id/pages", Public.savePageComponents);

  // Form Submissions (Public endpoint for frontend forms)
  router.post("/form-submissions", FormSubmission.create);

  router.get("/sample-elements", Public.sampleElements);


  app.use("/v1", router);
};


export const routes = {
  // public routes:
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  accountVerification: '/account-verification',
  // testing: '/testing',
  pricing: '/pricing',

  // private routes:
  dashboard: '/app/dashboard',
  subscriptions: '/app/subscriptions',
  invoices: '/app/invoices',
  profile: '/app/profile',


  // new routes
  websiteMakerSelection: '/app/website-maker/selection', // user select type of project either built empty, with template or with AI
  websiteMakerDetailsForm: '/app/website-maker/details-form', // user fill details for website name, description, category etc.
  // websiteMakerBuilder: '/app/website-maker/builder?project=[project_ID]&type=[type_name]', // user can see the project and edit it
  websiteMakerBuilder: '/app/website-maker/builder/project/:id', // user can see the project and edit it
  websiteMakerProjectPreview: '/app/website-maker/project/:id/preview', // user can preview the project; type_name is either 'standalone' or 'external'
  websiteMakerProgress: '/app/website-maker/progress',

  // old routes will not be used for now as these were wriiten by previous developer and we are implementing new logic
  builder: '/app/builder/', //deprecated
  templates: '/app/builder/templates', //deprecated
  ai: '/app/builder/ai', //deprecated
  AiMagic: '/app/builder/ai-magic', //deprecated

  dqBuilder: '/app/builder/dq-builder', //deprecated
  DqBuilderTest: '/app/builder/dq-builder/test', //deprecated
  dqBuilderPreview: '/app/builder/dq-builder/Preview', //deprecated
  // old routes ends here
}

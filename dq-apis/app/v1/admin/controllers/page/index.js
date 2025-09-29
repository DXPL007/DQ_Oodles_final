const { User, Project, Page, sequelize, Media } = require("@app/models");
const {
  handleResponse,
  handleError,
  getPagination,
  sortingData,
  buildSearchFilterQuery,
  getPagingResults,
  dbTablePrefix,
  getSlug,
} = require("@app/v1/utils");
const {
  createPage,
  updatePage,
  findOnePage,
  deletePage,
} = require("./validator");
const i18next = require("@app/v1/i18n");

/**
 * Creates a new page.
 *
 * @async
 * @function create
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.create = async (req, res) => {
  const { error } = createPage.validate(req.body);

  if (error) {
    handleError(error, req, res);
    return;
  }

  req.body.slug = getSlug(
    req.body?.slug?.length > 0 ? req.body.slug : req.body.name
  );

  try {
    const page = await Page.create({
      ...req.body,
      user_id: req.headers.user_id,
    });

    handleResponse(res, {
      data: { page },
      message: i18next.t("page.createSuccess"),
    });
  } catch (error) {
    console.log("error>>>>", error);
    handleError(error, req, res);
  }
};

/**
 * Retrieves a paginated list of pages based on search and filter criteria.
 *
 * @function findAll
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.findAll = (req, res) => {
  
  if (!req.query.project_id) {
    return handleError({ message: "Project ID is required." }, req, res);
  }

  try {
    const { page, per_page } = req.query;
    const { limit, offset } = getPagination(page, per_page);
    const sortResponse = sortingData(req);

    Page.findAndCountAll({
      where: buildSearchFilterQuery(req, ["name", "description"], {
        project_id: req.query.project_id,
      }),
      order: [[sortResponse.sortKey, sortResponse.sortValue]],
      limit,
      offset,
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
 * Retrieves page details by ID.
 *
 * @async
 * @function findOne
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.findOne = async (req, res) => {
  const { error } = findOnePage.validate(req.params);

  if (error) {
    handleError(error, req, res);
    return;
  }
  try {
    const data = await Page.findOne({ where: { id: req.params.id } });
    
    handleResponse(res, { data: data ? data : {} });
  } catch (error) {
    handleError(error, req, res);
  }
};

/**
 * Updates page details by ID.
 *
 * @async
 * @function update
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.update = async (req, res) => {
  const { error } = updatePage.validate(req.body);

  if (error) {
    handleError(error, req, res);
    return;
  }

  try {
    Page.update(req.body, { where: { id: req.params.id } })
      .then((data) => {
        data[0] === 1
          ? handleResponse(res, { message: i18next.t("page.updateSuccess") })
          : handleError(i18next.t("page.notFound"), req, res);
      })
      .catch((error) => {
        console.log("error>>>>>", error);
        handleError(error, req, res);
      });
  } catch (error) {
    console.log("error>>>>>", error);
    handleError(error, req, res);
  }
};

/**
 * Controller function to delete a page by its ID
 *
 * @async
 * @function
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
exports.delete = async (req, res) => {
  const { error } = deletePage.validate(req.params);

  if (error) {
    handleError(error, req, res);
    return;
  }

  try {
    Page.destroy({
      where: { id: req.params.id },
    }).then((data) => {
      data == 1
        ? handleResponse(res, { message: i18next.t("page.deleteSuccess") })
        : handleError(i18next.t("page.notFound"), req, res);
    });
  } catch (error) {
    handleError(error, req, res);
  }
};

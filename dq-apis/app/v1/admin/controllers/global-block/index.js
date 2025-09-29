const { User, Project, GlobalBlock, sequelize, Media } = require("@app/models");
const {
  handleResponse,
  handleError,
  getPagination,
  sortingData,
  buildSearchFilterQuery,
  getPagingResults,
  dbTablePrefix,
} = require("@app/v1/utils");
const {
  createGlobalBlock,
  updateGlobalBlock,
  deleteGlobalBlock,
} = require("./validator");
const i18next = require("@app/v1/i18n");

/**
 * Creates a new global block.
 *
 * @async
 * @function create
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.create = async (req, res) => {
  console.log(req.body, "req.body>>>>>>>>>>>>");
  
  const { error } = createGlobalBlock.validate(req.body);

  if (error) {
    handleError(error, req, res);
    return;
  }

  try {
    const global = await GlobalBlock.create({
      ...req.body,
      user_id: req.headers.user_id,
    });

    handleResponse(res, {
      data: { global },
      message: i18next.t("page.global.createSuccess"),
    });
  } catch (error) {
    console.log("error>>>>>", error);
    handleError(error, req, res);
  }
};

/**
 * Retrieves a paginated list of global blocks based on search and filter criteria.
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

    GlobalBlock.findAndCountAll({
      where: buildSearchFilterQuery(req, ["name"], {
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
 * Updates global block details by ID.
 *
 * @async
 * @function update
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.update = async (req, res) => {
  const { error } = updateGlobalBlock.validate(req.body);

  if (error) {
    handleError(error, req, res);
    return;
  }

  try {
    GlobalBlock.update(req.body, { where: { id: req.params.id } })
      .then((data) => {
        data[0] === 1
          ? handleResponse(res, { message: i18next.t("page.global.updateSuccess") })
          : handleError(i18next.t("page.global.notFound"), req, res);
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
 * Controller function to delete a global block by its ID
 *
 * @async
 * @function
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
exports.delete = async (req, res) => {
  const { error } = deleteGlobalBlock.validate(req.params);

  if (error) {
    handleError(error, req, res);
    return;
  }

  try {
    GlobalBlock.destroy({
      where: { id: req.params.id },
    }).then((data) => {
      data == 1
        ? handleResponse(res, { message: i18next.t("page.global.deleteSuccess") })
        : handleError(i18next.t("page.global.notFound"), req, res);
    });
  } catch (error) {
    handleError(error, req, res);
  }
};

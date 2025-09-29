const { User, Project, PageBlock, sequelize, Media } = require("@app/models");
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
  createPageBlock,
  updatePageBlock,
  findOnePageBlock,
  deletePageBlock,
} = require("./validator");
const i18next = require("@app/v1/i18n");

/**
 * Creates a new page block.
 *
 * @async
 * @function create
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.create = async (req, res) => {
  const { error } = createPageBlock.validate(req.body);

  if (error) {
    handleError(error, req, res);
    return;
  }


  try {
    const page = await PageBlock.create({
      ...req.body,
      user_id: req.headers.user_id,
    });

    handleResponse(res, {
      data: { page },
      message: i18next.t("page.block.createSuccess"),
    });
  } catch (error) {
    handleError(error, req, res);
  }
};

/**
 * Retrieves a paginated list of pages blocks based on search and filter criteria.
 *
 * @function findAll
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.findAll = (req, res) => {

  if (!req.query.page_id) {
    return handleError({ message: "Page ID is required." }, req, res);
  }

  try {
    const { page, per_page } = req.query;
    const { limit, offset } = getPagination(page, per_page);
    const sortResponse = sortingData(req);

    PageBlock.findAndCountAll({
      where: buildSearchFilterQuery(req, ["name"], {
      page_id: req.query.page_id,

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
 * Updates page block details by ID.
 *
 * @async
 * @function update
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.update = async (req, res) => {
  const { error } = updatePageBlock.validate(req.body);

  if (error) {
    handleError(error, req, res);
    return;
  }

  try {
    PageBlock.update(req.body, { where: { id: req.params.id } })
      .then((data) => {
        data[0] === 1
          ? handleResponse(res, { message: i18next.t("page.block.updateSuccess") })
          : handleError(i18next.t("page.block.notFound"), req, res);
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
 * Controller function to delete a page block by its ID
 *
 * @async
 * @function
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
exports.delete = async (req, res) => {
  const { error } = deletePageBlock.validate(req.params);

  if (error) {
    handleError(error, req, res);
    return;
  }

  try {
    PageBlock.destroy({
      where: { id: req.params.id },
    }).then((data) => {
      data == 1
        ? handleResponse(res, { message: i18next.t("page.block.deleteSuccess") })
        : handleError(i18next.t("page.block.notFound"), req, res);
    });
  } catch (error) {
    handleError(error, req, res);
  }
};

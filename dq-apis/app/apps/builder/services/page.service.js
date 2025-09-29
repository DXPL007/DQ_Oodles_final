const { TemplatePage } = require('@app/models');

const create = async (data, options = {}) => TemplatePage.create(data, options);
const findAll = async (query = {}) => TemplatePage.findAll({ where: query });
const findById = async (id) => TemplatePage.findByPk(id);
const update = async (id, data, options = {}) => {
  const updateOptions = { where: { id }, ...options };
  return TemplatePage.update(data, updateOptions);
};
const remove = async (id, options = {}) => TemplatePage.destroy({ where: { id }, ...options });

module.exports = { create, findAll, findById, update, remove }; 
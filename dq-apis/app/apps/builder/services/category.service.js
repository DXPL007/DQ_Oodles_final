const { TemplateCategory } = require('@app/models');

const create = async (data) => TemplateCategory.create(data);
const findAll = async (query = {}) => TemplateCategory.findAll({ where: query });
const findById = async (id) => TemplateCategory.findByPk(id);
const update = async (id, data) => TemplateCategory.update(data, { where: { id } });
const remove = async (id) => TemplateCategory.destroy({ where: { id } });

module.exports = { create, findAll, findById, update, remove }; 
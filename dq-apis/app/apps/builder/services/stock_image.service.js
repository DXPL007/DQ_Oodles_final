const { StockImage } = require('@app/models');

const create = async (data) => StockImage.create(data);
const findAll = async (query = {}) => StockImage.findAll({ where: query });
const findById = async (id) => StockImage.findByPk(id);
const update = async (id, data) => StockImage.update(data, { where: { id } });
const remove = async (id) => StockImage.destroy({ where: { id } });

module.exports = { create, findAll, findById, update, remove }; 
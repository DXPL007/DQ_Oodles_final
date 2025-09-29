const { Component } = require('@app/models');

const create = async (data, options = {}) => Component.create(data, options);
const findAll = async (query = {}) => Component.findAll({ where: query });
const findById = async (id) => Component.findByPk(id);
const update = async (id, data, options = {}) => {
  const updateOptions = { where: { id }, ...options };
  return Component.update(data, updateOptions);
};
const remove = async (id, options = {}) => Component.destroy({ where: { id }, ...options });

module.exports = { create, findAll, findById, update, remove }; 
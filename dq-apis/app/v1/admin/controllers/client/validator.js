const Joi = require('joi');

const createClient = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).optional(),
  email: Joi.string().email().required(),
  first_name: Joi.string().required(),
  last_name: Joi.string().required(),
  phone_number: Joi.string().pattern(/^\d{10,15}$/).allow(null, ''),
  company: Joi.string().allow(null, ''),
  status: Joi.string().valid('active', 'inactive').default('active'),
  user_id: Joi.number().integer().allow(null),
});

const loginClient = Joi.object({
  email: Joi.string().email().required(),
  phone_number: Joi.string().pattern(/^\d{10,15}$/).allow(null, ''),
  password: Joi.string().min(6).max(50).required(),
});

const getClients = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  per_page: Joi.number().integer().min(1).max(100).default(10),
  status: Joi.string().valid('active', 'inactive').allow(null, ''),
  search: Joi.string().allow(null, ''),
  sortKey: Joi.string().valid('first_name', 'last_name', 'email', 'status').default('first_name'),
  sortValue: Joi.string().valid('ASC', 'DESC').default('ASC'),
});

const getClientById = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).required(),
});

const deleteClient = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).required(),
});

const updateClient = Joi.object({
  id: Joi.string().guid({ version: 'uuidv4' }).required(),
  email: Joi.string().email().optional(),
  first_name: Joi.string().optional(),
  last_name: Joi.string().optional(),
  phone_number: Joi.string().pattern(/^\d{10,15}$/).allow(null, ''),
  company: Joi.string().allow(null, ''),
  status: Joi.string().valid('active', 'inactive').optional(),
  user_id: Joi.number().integer().allow(null),
});

module.exports = {  createClient,  loginClient,  getClients,  getClientById, deleteClient,updateClient};


const { Client } = require('@models');
const { handleResponse, handleError, getPagination, sortingData, buildSearchFilterQuery, getPagingResults } = require('@utils');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const validator = require('./validator'); // Import validation


//const { handleResponse, handleError, getPagination, sortingData, buildSearchFilterQuery, getPagingResults } 
//= require('../../utils');

/*const createClient = async (req, res) => {
  try {
    const client = await Client.create(req.body);
    res.json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};*/

const createClient = async (req, res) => {
  try {
    const { username, password, first_name, last_name,email, phone_number, company, status, user_id } = req.body;

    const { error, value } = validator.createClient.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });
   
    const existingClient = await Client.findOne({ where: { username } });
    if (existingClient) return res.status(409).json({ error: 'Username already exists' });
    
    const hashedPassword = await bcrypt.hash(password, 10);
   
    const client = await Client.create({username,password: hashedPassword,first_name,last_name,email,phone_number,company,status,user_id });
    //res.status(201).json({ message: 'Client created successfully', client });
    res.json({ message: "Client created successfully!","error":"false","data":client });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const loginClient = async (req, res) => {
  try {
    const { email, password } = req.body;

    const { error, value } = validator.loginClient.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const client = await Client.findOne({ where: { email } });
    if (!client) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, client.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: client.id }, 'your_secret_key', { expiresIn: '1h' });

    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const getClientById = async (req, res) => {
  try {

    const { error, value } = validator.getClientById.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

      const client = await Client.findOne({ where: { id: req.params.id } });
      if (!client) {
          return res.status(404).json({ message: 'client not found' });
      }
      res.json(client);
  } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
  }
};

const getClients = async (req, res) => {
  try {
    const { page, per_page } = req.query
		const { limit, offset } = getPagination(page, per_page)
		const sortResponse = sortingData(req)

    const { error, value } = validator.getClients.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });


    //const clients = await Client.findAll();
    //res.json(clients);
    const clients = await Client.findAndCountAll({
      where: buildSearchFilterQuery(req, ['name', 'email', 'phone']),
      order: [[sortResponse.sortKey, sortResponse.sortValue]],
      limit,
      offset
    });

    res.json( getPagingResults(clients, page,  limit) );

    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateClient = async (req, res) => {
  try {

    const { error, value } = validator.updateClient.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message }); 
    
    const { id } = req.params;
    const updated = await Client.update(req.body, { where: { id } });
    res.json({ message: "Client updated", updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteClient = async (req, res) => {
  try {
    const { id } = req.params;

    const { error, value } = validator.deleteClient.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message }); 
    
    await Client.destroy({ where: { id } });
    res.json({ message: "Client deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createClient,loginClient, getClients,getClientById, updateClient, deleteClient };

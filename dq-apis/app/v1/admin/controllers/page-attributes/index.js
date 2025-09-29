
const { PageAttribute } = require('@models');

const createPageAttribute = async (req, res) => {
  try {
    const pageattribute = await PageAttribute.create(req.body);
    res.json(pageattribute);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPageAttributes = async (req, res) => {
  try {
    const pageattribute = await PageAttribute.findAll();
    res.json(pageattributes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updatePageAttribute = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await PageAttribute.update(req.body, { where: { id } });
    res.json({ message: "Page Attribute updated", updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deletePageAttribute = async (req, res) => {
  try {
    const { id } = req.params;
    await PageAttribute.destroy({ where: { id } });
    res.json({ message: "PageAttribute deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createPageAttribute, getPageAttributes, updatePageAttribute, deletePageAttribute };

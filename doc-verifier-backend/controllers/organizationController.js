const Organization = require('../models/Organization');

const createOrganization = async (req, res) => {
  const { name, domain } = req.body;
  const org = await Organization.create({ name, domain, admin: req.user._id });
  res.status(201).json(org);
};

const getOrganizations = async (req, res) => {
  const orgs = await Organization.find();
  res.json(orgs);
};

module.exports = { createOrganization, getOrganizations };

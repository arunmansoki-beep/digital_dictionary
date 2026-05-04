const ResourcePerson = require('../models/ResourcePerson');

const createResourcePerson = async (data) => {
    return await ResourcePerson.createResourcePerson(data);
};

module.exports = {
    createResourcePerson
};
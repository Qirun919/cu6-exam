/*
    instruction: setup the organizer controller with the following functions:
    - getOrganizers - Retrieve all organizers
    - getOrganizer - Retrieve a specific organizer
    - AddNewOrganizer - Add a new organizer
    - updateOrganizer - Update an organizer
    - deleteOrganizer - Delete an organizer
*/

const Organizer = require("../models/organizer");

// Get all organizers
const getOrganizers = async () => {
  return await Organizer.find().sort({ _id: -1 });
};

// Get one organizer by ID
const getOrganizer = async (id) => {
  return await Organizer.findById(id);
};

// Create new organizer
const createOrganizer = async (name, bio, contact,) => {
  const newOrganizer = new Organizer({
    name,
    bio,
    contact,
  });
  await newOrganizer.save();
  return newOrganizer;
};

// Update a organizer
const updateOrganizer = async (id, name, bio, contact) => {
  const updatedOrganizer = await Organizer.findByIdAndUpdate(
    id,
    {
      name,
      bio,
      contact,
    },
    { new: true }
  );
  return updatedOrganizer;
};

// Delete a organizer
const deleteOrganizer = async (id) => {
  return await Organizer.findByIdAndDelete(id);
};

module.exports = {
  getOrganizers,
  getOrganizer,
  createOrganizer,
  updateOrganizer,
  deleteOrganizer,
};

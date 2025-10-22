/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/

const Registration = require("../models/registration");
// Get Registrations event by Registration.id
const getRegistrationsByEvent = async (req, res, event) => {
  try {
    const registrations = await Registration.find().populate(event);
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create a new registration
const createRegistration = async (req, res) => {
  try {
    const { event, name, email, phone } = req.body;

    const newRegistration = new Registration({
      event,
      name,
      email,
      phone,
    });

    await newRegistration.save();
    res.status(201).json(newRegistration);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Export controller functions
module.exports = {
  getRegistrationsByEvent,
  createRegistration,
};

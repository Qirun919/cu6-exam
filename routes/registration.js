/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/

const express = require("express");
// create express router
const router = express.Router();

const {
  getRegistrationsByEvent,
  createRegistration,
} = require("../controllers/registration");

// import the Event model
const Registration = require("../models/registration");

// GET /registration/:id - get a specific registration by EventID (public)
router.get("/", async (req, res) => {
  try {
    const registrations = await getRegistrationsByEvent(req, res);
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// POST /registration - add a new registration
router.post("/", async (req, res) => {
  try {
    const newRegistration = await createRegistration(req.body);
    res.status(201).json(newRegistration);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to create Registration" });
  }
});

module.exports = router;

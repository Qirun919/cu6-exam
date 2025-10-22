/*
    instruction: setup the event routes according to the following requirements:
    - `GET /events`: List all events with sorting, pagination and filtering
    - `GET /events/:id`: Get a specific event by its id
    - `POST /events`: Add a new event
    - `PUT /events/:id`: Update an event
    - `DELETE /events/:id`: Delete an event
*/

const express = require("express");
// create express router
const router = express.Router();

const {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/event");

// import the Event model
const Event = require("../models/event");

// GET /events - list all events (public)
router.get("/", async (req, res) => {
  try {
    const events = await getEvents(req, res);
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// GET /events/:id - get a specific event by ID 
router.get("/:id", async (req, res) => {
  try {
    const event = await getEvent(req, res);
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// POST /events - add a new event
router.post("/", async (req, res) => {
  try {
    const newEvent = await createEvent(req.body);
    res.status(201).json(newEvent);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to create Organizer" });
  }
});

// PUT /events/:id - update a event 
router.put("/:id", async (req, res) => {
  try {
    await updateEvent(req, res);
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// DELETE /events/:id - delete a event 
router.delete("/:id", async (req, res) => {
  try {
    await deleteEvent(req, res);
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

module.exports = router;

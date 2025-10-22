/*
    instruction: setup the routes for the organizer entity according to the following requirements:
    - `GET /organizers`: List all organizers
    - `GET /organizers/:id`: Get a specific organizer by its id
    - `POST /organizers`: Add a new organizer
    - `PUT /organizers/:id`: Update an organizer
    - `DELETE /organizers/:id`: Delete an organizer
*/

const express = require("express");
// create express router
const router = express.Router();

const {
  getOrganizers,
  getOrganizer,
  createOrganizer,
  updateOrganizer,
  deleteOrganizer,
} = require("../controllers/organizer");

// import the Organizer model
const Organizer = require("../models/organizer");

// GET /organizers - list all organizers (public)
router.get("/", async (req, res) => {
  try {
    const organizers = await getOrganizers();
    res.status(200).send(organizers);
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// GET /organizers/:id - get a specific organizer by ID (public)
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const organizer = await getOrganizer(id);
    if (!organizer) {
      return res.status(404).send({ message: "Organizer not found" });
    }
    res.status(200).send(organizer);
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// POST /organizers - add a new organizer (staff or admin)
router.post("/", async (req, res) => {
  try {
    const newOrganizer = await createOrganizer(req.body);
    res.status(201).json(newOrganizer);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to create Organizer" });
  }
});

// PUT /organizers/:id - update a organizer (staff or admin)
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { name, bio, contact } = req.body;

    if (!name) {
      return res.status(400).send({ message: "Name is required" });
    }

    const updatedOrganizer = await updateOrganizer(id, name, bio, contact);

    res.status(200).send(updatedOrganizer);
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// DELETE /organizers/:id - delete a organizer (admin only)
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteOrganizer(id);
    res
      .status(200)
      .send({ message: `Organizer with ID ${id} has been deleted` });
  } catch (error) {
    console.error(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

module.exports = router;

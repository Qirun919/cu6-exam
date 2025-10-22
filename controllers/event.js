const Event = require("../models/event");

/*
    INSTRUCTION: setup event controller functions here
    - getEvents: get all events
    - getEvent: get a specific event
    - createEvent: create a new event
    - updateEvent: update a event
    - deleteEvent: delete a event
*/

// Get all events
const getEvents = async (req, res, page = 1, itemsPerPage = 6) => {
  try {
    const events = await Event.find()
      .populate("organizer")
      .limit(itemsPerPage)
      .skip((page - 1) * itemsPerPage)
      .sort({ _id: -1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get a specific event by ID
const getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("organizer");
    if (!event) return res.status(404).json({ error: "Event not found" });
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create a new event
const createEvent = async (req, res) => {
  try {
    const { title, date, location, category, description, organizer } =
      req.body;

    const newEvent = new Event({
      title,
      date,
      location,
      category,
      description,
      organizer,
    });

    await newEvent.save();
    res.status(201).json(newEvent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update a event
const updateEvent = async (req, res) => {
  try {
    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedEvent)
      return res.status(404).json({ error: "Event not found" });

    res.json(updatedEvent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete a event
const deleteEvent = async (req, res) => {
  try {
    const deletedEvent = await Event.findByIdAndDelete(req.params.id);
    if (!deletedEvent)
      return res.status(404).json({ error: "Event not found" });

    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Export controller functions
module.exports = {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
};

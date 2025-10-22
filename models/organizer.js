/*
    instruction: setup the organizer schema according to the following requirements:
    - name: (String, required)
    - bio: (String) - A brief biography or description of the organizer
    - contact: (String) - Contact information for the organizer
*/

const mongoose = require("mongoose");
const { Schema, model } = mongoose;

// declare schema for
const organizerSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  bio: {
    type: String,
  },
  contact: {
    type: String,
  },
});

// create a Modal from the schema
const Organizer = model("Organizer", organizerSchema);

// export the Modal
module.exports = Organizer;

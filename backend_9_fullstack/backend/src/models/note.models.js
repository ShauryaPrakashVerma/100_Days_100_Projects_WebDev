const mongoose = require("mongoose")



const noteSchema = new mongoose.Schema({
    title : String,
    description : String
})

const noteModel = mongoose.model("Notes", noteSchema)   // this is responsible for creating the model, the "Notes" is the name of the collection under which all the notes will be stored.

module.exports = noteModel
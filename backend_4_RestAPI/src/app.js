/*
Two taks mainly:

1. Server creation
2. Server configuration

*/

const express = require("express")

const app = express()       // server created


// middleware to ensure that the app can read the content of the note
app.use(express.json())


const notes = [{
    "title": "title 1",
    "description": "dummy description"
}]

app.get("/", (req, res) => {
    res.send("Hello ji ! Life is enjoy")
})

app.post("/form", (req, res) => {

    console.log(req.body)
    notes.push(req.body)
    res.send("Form submitted")
})

app.get('/form', (req, res) => {
    res.send(notes)
})


// DELETE Api Method
// params - always use ":"

app.delete('/form/:index', (req, res) => {
    delete notes[req.params.index]
    res.send("note deleted successfully")
})

// PATCH
// to update some field of the notes
// here the req.body contains the description i.e. the field that is to be modified
app.patch('/form/:index', (req, res) => {
    notes[req.params.index].description = req.body.description

    res.send("notes updated successfully")
})

module.exports = app
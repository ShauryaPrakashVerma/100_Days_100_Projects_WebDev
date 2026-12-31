const express = require("express")

const noteModel = require("./models/notes.model")

const app = express()

app.use(express.json())


/*
POST Api
- to create and update the notes data in the database
*/

app.post('/notes',async (req, res)=>{
    const { title, description } = req.body
    
    const note = await noteModel.create({
        title, description
    })

    res.status(201).json({
        message: "note created successfully",
        note
    })
})

/*
GET Api
- to fetch all the notes stored in the database


find() => returns data in an array of objects always
*/

app.get('/notes',async (req, res) => {
    
    const notes = await noteModel.find()

    res.status(200).json({
        message: "Notes fetched successfully",
        notes
    })
})


module.exports = app


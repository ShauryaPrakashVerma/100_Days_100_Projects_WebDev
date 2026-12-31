require("dotenv").config()

const app = require("./src/app")

// mongoose already installed
const mongoose = require("mongoose")

const connectToDb = require("./src/config/database")


connectToDb()

app.listen(3000, () => {
    console.log("Server running on port 3000")
})
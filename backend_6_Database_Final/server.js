const app = require("./src/app")

const mongoose = require("mongoose")

function connectToDB(){
    // mongoose.connect("mongodb+srv://shauryaverma22_db_user:xpFaLoeUfXicvH9L@cluster0.2rcgr8a.mongodb.net/")   // connect mongoose to cluster
    mongoose.connect("mongodb+srv://shauryaverma22_db_user:xpFaLoeUfXicvH9L@cluster0.2rcgr8a.mongodb.net/day6")   // connect mongoose to cluster then database, if not present then create one
        .then(() => {
        console.log("Connected to database")
    })
}

connectToDB()

app.listen(3000, () => {
    console.log("Server running on port 3000")
})
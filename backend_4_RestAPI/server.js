/*

Main task of server.js:

1. Start the server

*/

const app = require('./src/app')


app.listen(3000, () => {
    console.log("server is running on port 3000")
})


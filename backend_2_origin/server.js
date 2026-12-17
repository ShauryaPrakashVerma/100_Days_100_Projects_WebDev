const express = require("express")

const app = express()       // create a server instance

app.get('/', (req, res)=>{
  res.send('Hello World')  
})


app.get('/about', (req, res) => {
  res.send("This is The about page")
})

app.listen(3000, () => {
  console.log("server running on port 3000")
})            // server start
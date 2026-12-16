const express = require("express")

const app = express()       // create a server instance

app.get('/', (req, res)=>{
  res.send('Hello World')  
})


app.listen(3000)            // server start
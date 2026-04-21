import express from "express";

const app = express()

const PORT = 3000

app.get("/project",(req, res)=> {
    res.send("<h1>http://localhost:3000/project</h1>")
})

app.get("/first",(req, res)=> {
    res.send("<h1>http://localhost:3000/first</h1>")
})
app.listen(PORT, () => {
    console.log("Server is running")
})
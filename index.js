const express = require("express")
const usersRoutes = require("./routes/users")
const employeesRoutes = require("./routes/employees")
const mongoose = require("mongoose");

const app = express()

const SERVER_PORT = process.env.SERVER_PORT || 3001
const DB_CONNECTION_STRING = "mongodb+srv://Avano:Z6CzrHANlcDeMlQg@comp3123.srxdm6m.mongodb.net/COMP3123_assigment1?retryWrites=true&w=majority&appName=COMP3123"

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use("/api/v1", usersRoutes)
app.use("/api/v1", employeesRoutes)

app.route("/")
    .get((req, res) => {
        res.send("<h1>COMP3123 Assignment 1</h1>")
    })

mongoose.connect(DB_CONNECTION_STRING, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log("MongoDB Connected!")
    app.listen(SERVER_PORT, () =>{
        console.log(`Server running at http://localhost:${SERVER_PORT}/`)
    })
}).catch(err => {console.log(err)})
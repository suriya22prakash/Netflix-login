
const express = require("express")
const cors = require("cors")
const app = express()

app.use(cors())

const uname = "suriyaprakash22092002@gmail.com"
const pass = "1234"


app.get("/login", (req, res) => {

    if (req.query.username === uname && req.query.password === pass) {
        res.send(true)

    }

    else {
        res.send(false)
    }

    console.log(req.query.username)
})

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// using middile ware to get post requests data to backend

app.post("/login", (req, res) => {

    if (req.body.username === uname && req.body.password === pass) {
        res.send(true)
    }

    else {
        res.send(false)
    }

})


const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
    console.log(`server started on port ${PORT}`)

})
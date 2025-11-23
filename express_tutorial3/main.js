import fs from 'fs'
import express from 'express'
const app = express()
const port = 3000

app.use(express.static("public"))

// here req -> incoming request, res -> response back to the client, next -> next middleware
// note that middleware order is very important
// here middleware 1 will be used as a logger for our requests
app.use((req, res, next) => {
    fs.appendFileSync("logs.txt", `${Date.now()} is a ${req.method}\n`)
    next()
})

app.use((req, res, next) => {
    console.log("Going through middleware 2")
    next()
})

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/about', (req, res) => {
    res.send('Hello about!')
})

app.get('/contact', (req, res) => {
    res.send('Hello contact!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

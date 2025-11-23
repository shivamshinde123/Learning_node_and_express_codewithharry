import express from 'express'
import blog_router from './Routes/blog.js'


const app = express()
const port = 3000

app.get('/', (req, res) => {
    console.log("Hey, its a GET request!")
    res.send('Hello World GET!')
})

app.post('/', (req, res) => {
    console.log("Hey, its a POST request!")
    res.send('Hello World POST!')
})

app.put('/', (req, res) => {
    console.log("Hey, its a PUT request!")
    res.send('Hello World PUT!')
})

app.use(express.static('public'))
app.use('/blog', blog_router)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

import express from 'express'

const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
  res.send('About us!')
})

app.get('/contact', (req, res) => {
  res.send('Hello Contact me!')
})

app.get('/blog', (req, res) => {
  res.send('Hello blog!')
})

// req.params is used to get the variale from the url
app.get('/blog/:slug', (req, res) => {
  res.send(`Hello ${req.params.slug}`)
})

// similarly we can use req.query to get the queries from url
// for example, in the url, localhost:3000/homepage/2?page=2&mode=dark
// here req.query.page will give us 2 and req.query.mode will give us 'dark'

app.use(express.static('public'))


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


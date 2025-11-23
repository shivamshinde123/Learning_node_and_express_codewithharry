import express from 'express'
import { dirname } from 'path'
import { fileURLToPath } from 'url'

const app = express()
const port = 3000

const __dirname = dirname(fileURLToPath(import.meta.url))

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  let siteName = "Adidas"
  let searchText = "Search Now"
  let arr = ["USA", "UK", "India", "Finland"]
  res.render("index", { siteName: siteName, searchText: searchText, arr: arr })
})

// app.get('/blog/:slug', (req, res) => {
//   let blogTitle = "adidas"
//   let blogContent = "Its a very good brand"
//   res.render("index", { blogTitle: blogTitle, blogContent: blogContent})
// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

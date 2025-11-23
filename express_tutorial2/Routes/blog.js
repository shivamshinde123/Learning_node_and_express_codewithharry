import express from 'express'

const router = express.Router()

// middleware that is specific to this router
router.use((req, res, next) => {
    console.log('Time: ', Date.now())
    next()
})

router.get('/', (req, res) => {
    res.send('Blog home page')
})

router.get('/about', (req, res) => {
    res.send('About this blog')
})

router.get('/blogpost/:slug', (req, res) => {
    const slug = req.params.slug
    res.send(`This is blog post number: ${slug}`)
})


export default router
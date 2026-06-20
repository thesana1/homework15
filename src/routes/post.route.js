const { Router } = require('express')
const { getAllPosts, getPostById, createPost, updatePost, deletePost } = require('../controllers/post.controller')
const isAuth = require('../middleware/isAuth')

const router = Router()

router.get('/', getAllPosts)
router.get('/:id', getPostById)
router.post('/', isAuth, createPost)
router.put('/:id', updatePost)
router.delete('/:id', deletePost)

module.exports = router

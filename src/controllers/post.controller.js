const Post = require('../models/Post')
const Comment = require('../models/Comment')

async function getAllPosts(req, res, next) {
    try {
        const posts = await Post.find().populate('comments').populate('author', 'username email avatar')
        res.status(200).json(posts)
    } catch (err) { next(err) }
}

async function getPostById(req, res, next) {
    try {
        const post = await Post.findById(req.params.id).populate('comments').populate('author', 'username email avatar')
        if (!post) return res.status(404).json({ message: 'Post not found' })
        res.status(200).json(post)
    } catch (err) { next(err) }
}

async function createPost(req, res, next) {
    try {
        const { title, content } = req.body
        if (!title || !content) {
            return res.status(400).json({ message: 'Title and content are required' })
        }
        const post = await Post.create({ title, content, author: req.user._id })
        await post.populate('author', 'username email avatar')
        res.status(201).json(post)
    } catch (err) { next(err) }
}

async function updatePost(req, res, next) {
    try {
        const { title, content } = req.body
        if (!title || !content) {
            return res.status(400).json({ message: 'Title and content are required' })
        }
        const post = await Post.findByIdAndUpdate(
            req.params.id,
            { title, content },
            { new: true, runValidators: true }
        ).populate('comments').populate('author', 'username email avatar')
        if (!post) return res.status(404).json({ message: 'Post not found' })
        res.status(200).json(post)
    } catch (err) { next(err) }
}

async function deletePost(req, res, next) {
    try {
        const post = await Post.findByIdAndDelete(req.params.id)
        if (!post) return res.status(404).json({ message: 'Post not found' })
        await Comment.deleteMany({ post: req.params.id })
        res.status(204).send()
    } catch (err) { next(err) }
}

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost }

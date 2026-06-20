const Comment = require('../models/Comment')
const Post = require('../models/Post')

async function getAllComments(req, res, next) {
    try {
        const comments = await Comment.find().populate('post', 'title')
        res.status(200).json(comments)
    } catch (err) { next(err) }
}

async function getCommentById(req, res, next) {
    try {
        const comment = await Comment.findById(req.params.id).populate('post', 'title')
        if (!comment) return res.status(404).json({ message: 'Comment not found' })
        res.status(200).json(comment)
    } catch (err) { next(err) }
}

async function createComment(req, res, next) {
    try {
        const { text, post } = req.body
        if (!text || !post) {
            return res.status(400).json({ message: 'Text and post ID are required' })
        }
        const postExists = await Post.findById(post)
        if (!postExists) {
            return res.status(404).json({ message: 'Post not found' })
        }
        const comment = await Comment.create({ text, post })
        const populated = await comment.populate('post', 'title')
        res.status(201).json(populated)
    } catch (err) { next(err) }
}

async function updateComment(req, res, next) {
    try {
        const { text } = req.body
        if (!text) {
            return res.status(400).json({ message: 'Text is required' })
        }
        const comment = await Comment.findByIdAndUpdate(
            req.params.id,
            { text },
            { new: true, runValidators: true }
        ).populate('post', 'title')
        if (!comment) return res.status(404).json({ message: 'Comment not found' })
        res.status(200).json(comment)
    } catch (err) { next(err) }
}

async function deleteComment(req, res, next) {
    try {
        const comment = await Comment.findByIdAndDelete(req.params.id)
        if (!comment) return res.status(404).json({ message: 'Comment not found' })
        res.status(204).send()
    } catch (err) { next(err) }
}

module.exports = { getAllComments, getCommentById, createComment, updateComment, deleteComment }

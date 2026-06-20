const mongoose = require('mongoose')

const CommentSchema = new mongoose.Schema({
    text: {
        type: String,
        required: [true, 'Comment text is required'],
        trim: true
    },
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post',
        required: [true, 'Post ID is required']
    }
}, { timestamps: true })

module.exports = mongoose.model('Comment', CommentSchema)

const cloudinary = require('../config/cloudinary')
const User = require('../models/User')
const Post = require('../models/Post')
const Comment = require('../models/Comment')

async function uploadAvatar(req, res, next) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No image file provided' })
        }

        const user = req.user

        if (user.avatar.public_id) {
            await cloudinary.uploader.destroy(user.avatar.public_id)
        }

        const b64 = Buffer.from(req.file.buffer).toString('base64')
        const dataUri = `data:${req.file.mimetype};base64,${b64}`

        const result = await cloudinary.uploader.upload(dataUri, {
            folder: 'avatars',
            width: 300,
            height: 300,
            crop: 'fill'
        })

        user.avatar.url = result.secure_url
        user.avatar.public_id = result.public_id
        await user.save()

        res.status(200).json({ message: 'Avatar uploaded successfully', avatar: user.avatar })
    } catch (err) { next(err) }
}

async function deleteUser(req, res, next) {
    try {
        const user = req.user

        if (user.avatar.public_id) {
            await cloudinary.uploader.destroy(user.avatar.public_id)
        }

        await Comment.deleteMany({ post: { $in: await Post.find({ author: user._id }).distinct('_id') } })
        await Post.deleteMany({ author: user._id })
        await User.findByIdAndDelete(user._id)

        res.status(200).json({ message: 'User and all associated data deleted' })
    } catch (err) { next(err) }
}

module.exports = { uploadAvatar, deleteUser }

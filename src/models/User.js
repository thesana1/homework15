const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    },
    avatar: {
        url: { type: String, default: '' },
        public_id: { type: String, default: '' }
    }
}, { timestamps: true })

module.exports = mongoose.model('User', UserSchema)

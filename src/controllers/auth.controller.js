const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

async function register(req, res, next) {
    try {
        const { username, email, password } = req.body
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Username, email, and password are required' })
        }
        const existing = await User.findOne({ $or: [{ email }, { username }] })
        if (existing) {
            return res.status(409).json({ message: 'Username or email already exists' })
        }
        const hashed = await bcrypt.hash(password, 10)
        const user = await User.create({ username, email, password: hashed })
        res.status(201).json({ message: 'User registered successfully', user: { id: user._id, username: user.username, email: user.email } })
    } catch (err) { next(err) }
}

async function login(req, res, next) {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' })
        }
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' })
        }
        const match = await bcrypt.compare(password, user.password)
        if (!match) {
            return res.status(401).json({ message: 'Invalid email or password' })
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
        res.status(200).json({ message: 'Login successful', token })
    } catch (err) { next(err) }
}

module.exports = { register, login }

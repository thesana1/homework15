const express = require('express')
const cors = require('cors')
const authRoutes = require('./routes/auth.route')
const userRoutes = require('./routes/user.route')
const postRoutes = require('./routes/post.route')
const commentRoutes = require('./routes/comment.route')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/users', userRoutes)
app.use('/posts', postRoutes)
app.use('/comments', commentRoutes)

app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(err.status || 500).json({ message: err.message || 'Internal server error' })
})

module.exports = app

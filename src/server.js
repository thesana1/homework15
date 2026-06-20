require('dotenv').config()
const app = require('./app')
const connectDB = require('./config/db')

connectDB().then(() => {
    app.listen(process.env.PORT || 5173, () => {
        console.log(`Server running on http://localhost:${process.env.PORT || 5173}`)
    })
})

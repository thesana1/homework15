const { Router } = require('express')
const { uploadAvatar, deleteUser } = require('../controllers/user.controller')
const isAuth = require('../middleware/isAuth')
const upload = require('../middleware/upload')

const router = Router()

router.put('/avatar', isAuth, upload.single('avatar'), uploadAvatar)
router.delete('/me', isAuth, deleteUser)

module.exports = router

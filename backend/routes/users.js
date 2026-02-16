// Import & Create express router
const router = require('express').Router()

// Require the user controller functions
const { loginUser, registerUser } = require('../controllers/userController')

// Bind user routes to controller functions
router.post('/login', loginUser)
router.post('/signup', registerUser)

module.exports = router
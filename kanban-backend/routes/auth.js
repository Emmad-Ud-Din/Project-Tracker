const express = require('express')
const router = express.Router()
const rateLimit = require('express-rate-limit')
const authController = require('../controllers/authController')

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  message: { message: 'Too many attempts, please try again in 15 minutes' }
})

router.post('/register', limiter, authController.register)
router.post('/login', limiter, authController.login)

module.exports = router

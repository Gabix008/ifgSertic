const express = require('express')
const UserController = require('../controllers/UserController')

const router = express.Router()

router.post('/users', UserController.create)
router.get('/users', UserController.list)

module.exports = router

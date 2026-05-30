const express = require('express')
const router = express.Router()
const ticketsController = require('../controllers/ticketsController')
const auth = require('../middleware/auth')

router.get('/', auth, ticketsController.getTickets)
router.post('/', auth, ticketsController.createTicket)
router.put('/:id', auth, ticketsController.updateTicket)
router.delete('/:id', auth, ticketsController.deleteTicket)

module.exports = router
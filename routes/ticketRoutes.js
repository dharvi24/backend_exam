const express = require('express');
const router = express.Router();

const {createTicket, getTickets, assignTicket, updateStatus, deleteTicket} = require('../controllers/ticketController');

const verify_token = require('../middleware/authMiddleware');
const allow_roles = require('../middleware/roleMiddleware');

router.post('/', verify_token, allow_roles('USER', 'MANAGER'),createTicket);
router.get('/', verify_token, getTickets);
router.patch('/:id/assign', verify_token, allow_roles('MANAGER', 'SUPPORT'), assignTicket);
router.patch('/:id/status', verify_token,allow_roles('MANAGER', 'SUPPORT'),updateStatus);
router.delete('/:id', verify_token, allow_roles('MANAGER'), deleteTicket);

module.exports = router;
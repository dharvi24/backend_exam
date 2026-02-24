const express = require('express');
const router  = express.Router();

const {createUser, getUsers} = require('../controllers/userContoller');

const verify_token = require('../middleware/authMiddleware');
const check_manager = require('../middleware/roleMiddleware');

router.post('/', verify_token, check_manager,createUser);
router.get('/', verify_token, check_manager, getUsers);

module.exports = router;
const express = require('express');
const router = express.Router();

const verify_token = require('../middleware/authMiddleware');

const {createComment, getComments, updateComment, deleteComment} = require('../controllers/commentController');

router.post('/tickets/:id/comments', verify_token, createComment);
router.get('/tickets/:id/comments', verify_token, getComments);
router.patch('/comments/:id', verify_token, updateComment);
router.delete('/comments/:id', verify_token, deleteComment);

module.exports = router;
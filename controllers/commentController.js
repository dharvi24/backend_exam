const db = require('../config/db');

const createComment = async (req, res) =>{
    const ticketId = req.params.id;
    const message = req.body;

    try{
        const[tickets]=await db.query('select * from tickets where id = ?', [ticketId]);

        if(tickets.length == 0){
            return res.status(400).json({message : 'Ticket is not there'});
        }
        const t = tickets[0];

        if(req.user.role !== 'MANAGER' && !(req.user.role === 'SUPPORT' && t.assigned_to === req.user.id) && !(req.user.role === 'USER' && t.created_by === req.user.id)){
            return res.status(403).json({message : 'Forbidden'});
        }
         await db.query(
            "insert into comments (ticket_id, user_id, message) values (?, ?, ?)",
            [ticketId, req.user.id, message]
        );

        res.status(201).json({ message: "Comment added" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    
    }
};


const getComments = async (req, res) => {
    const ticketId = req.params.id;

    try {
        const [ticket] = await db.query(
            "select * from tickets where id = ?",
            [ticketId]
        );

        if (ticket.length === 0) {
            return res.status(404).json({ message: "Ticket not found" });
        }

        const t = ticket[0];

        if (
            req.user.role !== 'MANAGER' && !(req.user.role === 'SUPPORT' && t.assigned_to === req.user.id) && !(req.user.role === 'USER' && t.created_by === req.user.id)
        ) {
            return res.status(403).json({ message: "Forbidden" });
        }

        const [comments] = await db.query(
            "select * from comments where ticket_id = ?",
            [ticketId]
        );

        res.status(200).json(comments);

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
};

const updateComment = async (req, res) => {
    const commentId = req.params.id;
    const { message } = req.body;

    try {
        const [comment] = await db.query(
            "select * from comments where id = ?",
            [commentId]
        );

        if (comment.length === 0) {
            return res.status(404).json({ message: "Comment not found" });
        }

        const c = comment[0];

        if (req.user.role !== 'MANAGER' && c.user_id !== req.user.id) {
            return res.status(403).json({ message: "Forbidden" });
        }

        await db.query(
            "update comments set message = ? WHERE id = ?",
            [message, commentId]
        );

        res.json({ message: "Comment updated" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
};


const deleteComment = async (req, res) => {
    const commentId = req.params.id;

    try {
        const [comment] = await db.query(
            "select * from comments where id = ?",
            [commentId]
        );

        if (comment.length === 0) {
            return res.status(404).json({ message: "Comment not found" });
        }

        const c = comment[0];

        if (req.user.role !== 'MANAGER' && c.user_id !== req.user.id) {
            return res.status(403).json({ message: "Forbidden" });
        }

        await db.query(
            "delete from comments where id = ?",
            [commentId]
        );

        res.json({ message: "Comment deleted" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = { createComment, getComments, updateComment, deleteComment};
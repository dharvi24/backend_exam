const db = require('../config/db');

const createTicket = async (req, res) => {
    const title = req.body.title;
    const description = req.body.description;
    const priority = req.body.priority;

    if(!title || !description) {
        res.status(400).json({message : 'Title and description are required'});
    }
    
    try{
        await db.query('insert into tickets ( title, description, priority, created_by) values (?,?,?,?)', [title, description, priority, req.user.id]);
        return res.status(201).json({message : 'Ticket created'});
    }catch(err){
        console.log(err);
        return res.status(500).json({message : 'Server error'});
    }
};

const getTickets = async (req, res)=>{
    try{
        let query;
        let params = [];

        if(req.user.role === 'MANAGER'){
            query = 'select t.*, u.id as creator_id, u.name as creator_name, u.email as creator_email, r.id as role_id, r.name as role_name from tickets t join users u on t.created_by = u.id join roles on u.role_id = role.id';
        }else if(req.user.role == 'SUPPORT'){
            query = 'select t.* from tickets t where t.assigned_to = ?';
            params = [req.user.id];
        }else{
            query = 'select t.* from tickets t where t.created_by = ?';
            params = [req.user.id];
        }

        const [tickets] = await db.query(query, params);

        return res.status(200).json(tickets);
    }catch(err){
        console.log(err);
        return res.status(500).json({message : 'Server error'});
    }
};

const assignTicket = async(req, res) =>{
    const id = req.params;
    const userId = req.body;
    try{
        const[user] = await db.query('select  * from users where id = ? ', [userId]);
        if(user.length == 0){
            return res.status(404).json({message : 'User not found'});
        }
        await db.query('update tickets set assigned_to = ? where id = ?', [userId, id]);

        return res.status(200).json({message : 'Tickets assigned'});
    }catch(err){
        console.log(err);
        return res.status(500).json({message : 'Server error'});
    }
};

const updateStatus = async (req, res) => {
    const id = req.params;
    const status = req.body;

    const valid = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];

    if(!valid.includes(status)){
        return res.status(400).json({message : 'Invalid status'});
    }

    try{
        await db.query('update tickets set status = ? where id = ?', [status, id]);

        return res.status(200).json({message : 'Status updated'});
    }catch(err){
        console.log(err);
        return res.status(500).json({message : 'Server error'});
    }
};

const deleteTicket = async(req, res) => {
    const id = req.params;

    try{
        await db.query('delete from tickets where id = ?', [id]);

        return res.status(200).json({message : 'Ticket deleted'});
    }catch(err){
        console.log(err);
        return res.status(500).json({message : 'Server error'});
    }
};

module.exports = {createTicket, getTickets, assignTicket, updateStatus, deleteTicket};
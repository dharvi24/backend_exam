const bcrypt = require('bcrypt');
const db = require('../config/db');

const createUser = async (req, res)=>{
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;
    const role = req.body.role_id;

    if(!name || !email || !password || !role){
        return res.status(400).json({message : 'All fields are required'});
    }

    try{
        const[exist_user] = await db.query('select * from users where email = ?', [email]);

        if(exist_user.length > 0) return res.status(400).json({message : 'Email for this already exists'});

        const[role_data] = await db.query('select id from roles where name = ?', [role]);

        if(role_data.length == 0) return res.status(400).json({message : 'Role does not exist'});

        const hash_pw = await bcrypt.hash(password, 10);

        await db.query('insert into users (name , email , password, role_id) values (?, ?, ?, ?)', [name, email, hash_pw, role_data[0].id]);
        
        res.status(200).json({message : 'User created'});

    }catch(err){
        console.log(err);
        return res.status(500).json({message : 'Server error'});
    }
}

const getUsers = async (req, res) =>{
    try{
        const[users] = await db.query('select users.id, users.name, users.email, users.created_at, roles.id as role_id, roles.name as role_name from users join roles on users.role_id = roles.id');

        const formatUsers = users.map(user => ({
            id : user.id,
            name : user.name,
            email : user.email,
            created_at : user.created_at,
            role : {
                id : user.role_id,
                name : user.role_name
            }
        }));

        return res.status(200).json(formatUsers);
    }catch(err){
        console.log(err);
        res.status(500).json({message : 'Server error'});
    }
}

module.exports = {createUser, getUsers};
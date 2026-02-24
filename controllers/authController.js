const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const login = async (req, res) =>{
    const email = req.body.email;
    const password = req.body.password;

    if(!email || !password){
        return res.status(400).json({ message : 'Email and password is required'});
    }
    try{
        const[result] = await db.query('select users.*, roles.name as role from users join roles on roles.id = users.role_id where email = ?', [email]);

        if(result.length == 0){
            return res.status(401).json({message : 'Invalid email or password'});
        }

        const user = result[0];
        const password_match = await bcrypt.compare(password, user.password);

        if(!password_match){
            return res.status(401).json({message : 'Invalid email or password'});
        }
        const token = jwt.sign(
            {
                id : user.id,
                role : user.role
            },
            process.env.JWT_SECRET_TOKEN,
            {expiresIn : '5h'}
        );
        res.status(200).json({message : 'Login success', token});
    }
    catch(error){
        console.log(error);
        res.status(500).json({message :'Server error'});
    }
};

module.exports = login;
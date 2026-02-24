const checkManager = (req, res, next) =>{
    if(req.user.role !== 'MANAGER'){
        return res.status(403).json({message : 'Manager allowed only'});
    }
    next();
};

module.exports = checkManager;

const allowRoles = (...allowed) =>{
    return(req, res, next)=>{
        if(!allowed.includes(req.user.role)){
            return res.status(403).json({message : 'Forbidden'});
        }
        next();
    };
};

module.exports = allowRoles;
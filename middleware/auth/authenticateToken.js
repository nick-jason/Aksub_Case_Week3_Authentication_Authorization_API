import jwt from "jsonwebtoken"

export const authenticateToken = (req, res, next) => {
    const {authorization} = req.headers

    if(!authorization){
        return res.status(401).json({
            message: 'Token is needed'
        })
    }

    const token = authorization.split(' ')[1]
    if(token == null){
        return res.status(401).json({
            message: 'Invalid token'
        })
    }

    const secret = process.env.ACCESS_TOKEN_SECRET  

    try{
        const jwtDecode = jwt.verify(token, secret)
        req.user = jwtDecode
        console.log(jwtDecode)
    }
    catch(error){
        return res.status(401).json({
            message: 'Unauthorized'
        })
    }
    next()
}
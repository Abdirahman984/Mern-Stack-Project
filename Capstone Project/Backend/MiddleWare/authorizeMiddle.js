import User from "../Module/UserInfo.js";
import jwt from 'jsonwebtoken'

export const protect = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]
   
    if (!token) return res.status(401).json({ message: "token is not provided" })

    // 1. check the token itself (shape, signature, expiry)
    let decoded
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch (error) {
        const message = error.name === 'TokenExpiredError'
            ? 'Token expired, please log in again'
            : 'Invalid token'
        return res.status(401).json({ message })
    }

    // 2. check the user still exists (a database error goes to errorHandler)
    try {
        const user = await User.findById(decoded.id).select('-password')
        if (!user) return res.status(401).json({ message: 'User no longer exists' })

        req.user = user
        next()
    } catch (error) {
        next(error)
    }
}

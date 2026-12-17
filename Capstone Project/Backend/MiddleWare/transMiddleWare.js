import User from '../Module/UserTransaction.js'
import jwt from 'jsonwebtoken'

export const protect = async (req, res, next) => {
    const token = headers.authorization?.split(" ")[1]
    if (!token) return res.status(401).json({ message: "token is not provided" })


    let decoded
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch (error) {
        return res.status(401).json({ message: 'Invalid or expired token' })
    }

    try {
        req.user = await User.findById(decoded.id)
        next()
    } catch (error) {
        next(error)
    }
}
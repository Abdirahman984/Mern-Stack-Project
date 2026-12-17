import userInfo from "../Module/UserInfo.js";
import { generateToken } from "../Utills/generateToken.js"

// register 
export const register = async (req, res, next) => {
    let { name, email, password, role } = req.body

    try {
        email = email.toLowerCase();
        const user = await userInfo.findOne({ email })
        if (user) return res.status(404).json({ message: "email have been already taken" })

        const newUser = await userInfo.create({ name, email, password, role })
        if (!newUser) return res.status(404).json({ message: "user is not found" })
        console.log('new user info', newUser)

       
        const token = generateToken({ id: newUser._id })
        res.status(201).json({
            token,
            user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role }
        })

    } catch (error) {
        next(error)
    }
}

// login 
export const login = async (req, res, next) => {
    let { email, password } = req.body

    
    try {
        if (!email || !password) {
            return res.status(400).json({ message: 'email and password are required' })
        }
        // same lowercase rule as register, or "Test@x.com" would never match
        email = email.toLowerCase();
        const logingUser = await userInfo.findOne({ email })
        
        if (!logingUser || !(await logingUser.comparePassword(password))) return res.status(401).json({ message: 'invalid email or password' })
        console.log("login info", logingUser)

        // login
        const token = generateToken({ id: logingUser._id })
        res.status(201).json({
            token,
            user: { id: logingUser._id, name: logingUser.name, email: logingUser.email, role: logingUser.role }
        })


    } catch (error) {
        next(error)
    }
}

// get user info

export const getProfile = async (req, res, next) => {
    try {
        const user = await userInfo.findById(req.user.id).select('-password')
        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        } 
        res.status(200).json({user})

    } catch (error) {
        next(error)
    }

}




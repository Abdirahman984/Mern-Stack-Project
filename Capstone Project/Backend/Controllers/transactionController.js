import userTransaction from "../Module/UserTransaction.js"


// get all user 
export const getUserTransactions = async (req, res, next) => {
    try {
        const users = await userTransaction.find(req.body)
        res.json(users)
    } catch (erro) {
        next(erro)
    }

}

// get one user
export const getUserInfoTransaction = async (req, res, next) => {

    try {
        const userInfo = await userTransaction.findById(req.params.id)
        if (!userInfo) return res.status(401).json({ message: 'user is not found' })
        res.json(userInfo)
    } catch (erro) {
        next(erro)
    }

}

// register user 
export const regisetrTransaction = async (req, res, next) => {
    let { title, amount, type, category, dueDate } = req.body

    try {

        const newUser = await userTransaction.create({ title, amount, type, category, dueDate })
        res.status(201).json(newUser)

        console.log("new user info", newUser)

    } catch (erro) {
        next(erro)
    }
}

// update user
export const upadateTransaction = async (req, res, next) => {
    let { id } = req.params
    try {
        const updateUser = await userTransaction.findByIdAndUpdate(id, req.body, { new: true })
        if (!updateUser) return res.status(404).json({ message: "user is not found" })
        res.json(updateUser)
    } catch (erro) {
        next(erro)
    }
}

// delete user
export const deletedTransaction = async (req, res, next) => {
    const { id } = req.params
    try {
        const deletedUser = await userTransaction.findByIdAndDelete(id)
        if (!deletedUser) return res.status(404).json({ message: "user you want delete is not found" })
        res.send("user is deleted")
    } catch (erro) {
        next(erro)
    }
}





import mongoose from "mongoose";

const userTransactionShema = mongoose.Schema({
    title: String,
    amount: Number,
    type: {
        type: String,
        enum: ['expense', 'income', 'salary'],
    },
    category: {
        type: String,
        enum: ['food', 'rent', 'shopping', 'gym', 'salary', 'other']
    },
    dueDate: Date,
})

const userTransaction =  mongoose.model ('UserIncome', userTransactionShema)

export default userTransaction;

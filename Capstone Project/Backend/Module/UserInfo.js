import mongoose from "mongoose";
import bcrypt from "bcryptjs";

export const userInfoSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: {
        type: String,
        enum: ['user', 'admin', 'student'],
        default: 'user'
    }
})

userInfoSchema.pre('save', async function () {

    if (!this.isModified('password')) return;

    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
})

userInfoSchema.methods.comparePassword = function (inputPassword)  {
    return bcrypt.compare(inputPassword, this.password)
}

const userInfo = mongoose.model('userInformation', userInfoSchema)

export default userInfo;
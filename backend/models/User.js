import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    userName: {
        type: String
    },
    email: {
        type: String
    },
    password: {
        type: String
    }
}, {
    timestamps: true
})

const UserModel = mongoose.model('User', userSchema )

export default UserModel;
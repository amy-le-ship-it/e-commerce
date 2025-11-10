import mongoose from "mongoose";



const DbCon = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("mongodb is connected")
    } catch (error) {
        console.log('mongodb is not connected',error)
    }
}

export default DbCon
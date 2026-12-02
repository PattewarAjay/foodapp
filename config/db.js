const mongoose=require('mongoose');

const connectDb= async()=>{
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/foodapp');
        console.log(`connected to database ${mongoose.connection.host}`);
        
    } catch (error) {
        console.log("not connected", error)
        
    }
}


module.exports = connectDb;
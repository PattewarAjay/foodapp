const mongoose = require('mongoose');


const userSchema = mongoose.Schema({

    username: {
        type: String,
        required:[true, 'user name is required']
    },
    email: {
        type: String,
        required: [true, 'email is required']
    },
    password: {
        type: String,
        required: [true, 'password is required']
    },
    address: {
        type: Array,
    },
    phone: {
        type: Number,
        required: [true, 'phone is required']
    },
    answer:{
        type:String,
        required: [true, "Answer is required"]

    },
    usertype: {
        type: String,
        required: [true, 'user type is required'],
        default:'clinet',
        enum:['clinet', 'admin', 'vendor', 'driver']
    },
    profile:{
        type: String,
        default:'https://i.pinimg.com/736x/0d/64/98/0d64989794b1a4c9d89bff571d3d5842.jpg'
    },
    orders: [{
  type: mongoose.Schema.Types.ObjectId,
  ref: 'order'
}]



},{timestamps:true})

module.exports = mongoose.model("user", userSchema);
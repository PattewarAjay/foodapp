const mongoose = require('mongoose');


const orderSchema = mongoose.Schema({

    foods:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'food'
    }],
    payment:{},
    state:{
        type:String,
        enum:["procesing","prepared", "on the way", "delevred"]
    },
    buyer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    }

},{timestamps:true})

module.exports = mongoose.model("order", orderSchema);
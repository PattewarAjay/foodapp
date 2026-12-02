const mongoose = require('mongoose');


const foodSchema = mongoose.Schema({

    title:{
        type: String,
        required:[true, "title is required"]
    },
    description:{
        type:String,
        required:[true, "discription is required"]
    },
    imageUrl:{
        type: String,
        default:'https://www.google.com/url?sa=i&url=https%3A%2F%2Fpngtree.com%2Fso%2Ffood-logo&psig=AOvVaw1iyC_4H7grEoG70WeKBtNY&ust=1751784839069000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMir3ZqRpY4DFQAAAAAdAAAAABAE'
    },
    price:{
        type:Number,
        required:[true, "discription is required"]
    },
    foodTags: {
        type:String
    },
    category:{
        type: String,
    },
    isAvailable:{
        type:Boolean,
        default:true
    },
    code:{
        type:String,
    },
    rating:{
        type:Number,
        default:1,
        min:1,
        max:5
    },
    ratingcount:{
        type:Number,
    },
    resturant:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'resturant'
    }


},{timestamps:true})

module.exports = mongoose.model("food", foodSchema);
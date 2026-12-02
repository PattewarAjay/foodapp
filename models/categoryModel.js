const mongoose = require('mongoose');


const categorySchema = mongoose.Schema({

    title:{
        type: String,
        required:[true, "title is required"]
    },
    imageUrl:{
        type: String,
        default:'https://www.google.com/url?sa=i&url=https%3A%2F%2Fpngtree.com%2Fso%2Ffood-logo&psig=AOvVaw1iyC_4H7grEoG70WeKBtNY&ust=1751784839069000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMir3ZqRpY4DFQAAAAAdAAAAABAE'
    },


},{timestamps:true})

module.exports = mongoose.model("category", categorySchema);
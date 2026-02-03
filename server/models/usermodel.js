const mongoose =require('mongoose');

const userSchema =new mongoose.Schema({
    name : {
        type:String,
        required : true,
        trim: true,
    },
    email : {
        type:String,
        unique : true,
        required : true,
        trim: true,
        lowercase : true,
    },
    phone : {
        type:String,
        required : true,
        minlength : 10,
        maxlength : 10,
    },
    status : {
        type:String,
        default : "Active",
        enum : ["Active", "InActive"],
    },
    createdAt : {
        type : Date,
        default : Date.now,
    },
    
})

module.exports = mongoose.model("usercopy", userSchema);
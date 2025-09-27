const mongoose = require("mongoose");

 const userSchema= new mongoose.Schema({

    firstName:{
        type:String
    },
    lastName:{
        type:String
    },
    email:{
        type:String
    },
    mob:{
        type:Number
    },

 },{timeseries:true})

  module.exports=mongoose.model("User",userSchema)
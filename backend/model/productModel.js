const mongoose=require('mongoose')

const productSchema=new mongoose.Schema({

    productname:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,   
    },
    price:{
        type:Number,
        required:true,
    },
    category:{
        type:String,
        required:true,
        unique:true 
    },
    createdBy:{
        type:String,
        required:true,
    }

})
const productdetails=mongoose.model("productdetails",productSchema)

module.exports=productdetails

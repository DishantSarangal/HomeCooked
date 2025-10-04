import mongoose, { Schema } from "mongoose";
const userinfo = new mongoose.Schema({
    name: {type : String , required : true} ,
    email: {type : String , required : true} ,
    password : {type : String , required : true , unique : true} , 
    phone: {type : String , required : true} , 
    gstin:{type : String , unique : true} ,
    pan : {type :String , unique : true},
    address :{type :String } ,
    cuisine :{type :String },
    role: {
        type: String,
        enum : ['user' , 'chef' , 'admin'] , 
        default : 'user'
    }

})

    const usermodel = mongoose.models.user || mongoose.model('user' , userinfo);
    export default usermodel;
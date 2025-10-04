import mongoose  from "mongoose";

const chefmenu = new mongoose.Schema({
    dish: {type: String , required : true} ,
    ingredients : {type: String , required : true} ,
    image : {type: String , required : true} ,
    about : {type: String , required : true} ,
    price:{type:Number , required:true}
});
const menu = mongoose.models.menu || mongoose.model("menu", chefmenu);
export default menu;
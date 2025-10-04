import mongoose  from "mongoose";

const cartitems = new mongoose.Schema({
    dish:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    quantity:{
        type: Number,
        required:true,
        min:[1, 'qunatity cant be less than 1'],
        default:1

    },
});
const cartquantity = new mongoose.Schema({
    user:{
        type: mongoose.Schema.ObjectId,
        ref:"user",
        required:true
    },
    expense:{
        type:Number, 
        default:0

    }
});
cartquantity.pre("save", async function (next) {
    let total = 0;
    await this.populate("items.product", "price"); 
    this.items.forEach(item => {
        total += item.quantity * item.product.price;
    });
    this.totalPrice = total;
    next();
});
const cart = mongoose.model.cart|| mongoose.model("cart" , cartquantity);
export default cart;
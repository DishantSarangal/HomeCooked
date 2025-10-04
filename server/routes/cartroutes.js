import express from "express";
import { addtocart, clearcart, getcart, removefromcart } from "../controller/cartcontroller.js";
import userauth from "../middlewares/authverify.js";

const cartroutes = express.Router();
cartroutes.post('/add' , addtocart);
cartroutes.get('/get' , userauth, getcart);
cartroutes.delete('/remove' , userauth, removefromcart);
cartroutes.delete('clearcart' , userauth , clearcart);

export default cartroutes;

import express from "express";
import cors from "cors";
import 'dotenv/config' ;
import cookieParser from "cookie-parser";
import connectDB from './configurations/mongodb.js';
import authroutes from "./routes/authroutes.js";
import chefroutes from "./routes/chefroutes.js";
import path from 'path';
import { fileURLToPath } from 'url';
import cartroutes from "./routes/cartroutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 4000 ;
//database connected
connectDB();
//middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({credentials : true}));

//server uplaod images 
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
//routes
app.get('/' , (req, res)=> res.send("API Working properly!!"));
app.use('/api/auth' , authroutes);
app.use('/api/crud' , chefroutes);
app.use('/api/cart' , cartroutes );



//server started
app.listen(port ,()=> console.log(`Server started on PORT: ${port}`));
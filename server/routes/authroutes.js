import express from 'express';
import userauth from '../middlewares/authverify.js';
import { login, register, registeraschef } from '../controller/authcontroller.js';

const authroutes = express.Router();
authroutes.post('/register' ,  register );
authroutes.post('/login' , login);
authroutes.post('/registeraschef' , registeraschef);
 export default authroutes;



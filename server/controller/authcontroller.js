import usermodel from '../modules/usermodule.js';
import bcrypt from 'bcryptjs';
import transport from '../configurations/nodemailer.js';
import jwt from 'jsonwebtoken';


// REGISTER
export const register = async (req, res) => {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password || !phone) {
        return res.json({ success: false, message: 'User not registered! Missing fields.' });
    }

    try {
        const existinguser = await usermodel.findOne({ email });
        if (existinguser) {
            return res.json({ success: false, message: 'User already exists!' });
        }

        const hashedpassword = await bcrypt.hash(password, 10);
        const newuser = new usermodel({ name, email, phone, password: hashedpassword });
        await newuser.save();

        const token = jwt.sign({ id: newuser._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        // Send welcome email
        const mail = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: 'Welcome to HomeCooked!',
            text: `Welcome ${name} to Home-cooked. A place to get all authentic homecooked food directly from the chefs nearby you.`
        };

        await transport.sendMail(mail);
        res.json({ success: true, message: 'User registered successfully!' });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// LOGIN
export const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.json({ success: false, message: 'Wrong credentials entered!' });
    }

    try {
        const existinguser = await usermodel.findOne({ email });
        if (!existinguser) {
            return res.json({ success: false, message: 'User not found' });
        }

        const matched = await bcrypt.compare(password, existinguser.password);
        if (!matched) {
            return res.json({ success: false, message: 'Invalid password!' });
        }

        const token = jwt.sign({ id: existinguser._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.json({
            success: true,
            message: 'User logged in successfully!',
            role: existinguser.role || 'user'
             
        });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};
// register as chef
export const registeraschef = async(req, res)=>{
    const {name,email,password,phone,gstin,pan , address , cuisine}=req.body;

const isValidPAN = (pan) => {
const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return panRegex.test(pan);
};
const isValidGSTIN = (gstin) => {
  const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return gstinRegex.test(gstin);
};
    if(!name || !email|| !password || !phone || !gstin ||!pan){
        return res.json({success:false , message: 'missing credentials!'});
    }
    try {
        const existinguser = await usermodel.findOne({email , gstin , pan , phone});
        if(existinguser){
            return res.json({success:false , message: 'chef already registred!'});
        }
        const hashedpassword = await bcrypt.hash(password , 10);
        const role = (gstin && pan) ? 'seller' : 'user';
        const newchef = new usermodel({name , email , phone , gstin, pan, password:hashedpassword ,  address , role ,cuisine ,verifiedseller: isValidGSTIN(gstin) && isValidPAN(pan) });
        await newchef.save();

        const token = jwt.sign({id: newchef._id }, process.env.JWT_SECRET ,{expiresIn:'7d'});
        res.cookie( 'token' , token , {
            httpOnly:true , 
            secure: process.env.NODE_ENV =='production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })
        const mail ={
            from: process.env.SENDER_EMAIL,
            to: email,
            subject:`Welcome to HomeCooked as chef!`,
            text:`Welcome ${name} to Homecooked a place where u can sell homecooked food from your home directly to the user`
        }
        await transport.sendMail(mail);
        return res.json({success:true , message: 'chef registred succesfully!' , chef : {
            name : newchef.name ,
            email : newchef.email ,
            phone : newchef.phone,
            gstin : newchef.gstin,
            pan : newchef.pan ,
            role : newchef.role,
            cuisine : newchef.cuisine,
            address: newchef.address,
            verifiedseller : newchef.verifiedseller



        } 

        });


    } catch (error) {
        return res.json({success:false , message: error.message});
    }

}

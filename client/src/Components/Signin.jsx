import React, { useContext, useState } from "react";
import "./Signin.css";
import leftImage from "./Photos/man.png";
import { content } from "../../context";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AuthPageWithImage() {
    const [isSignUp, setIsSignUp] = useState(false);
    const [formData, setFormData] = useState({
       name: "",
        email: "",
        password: "",

    });
    const [message, setMessage] = useState("");

    const navigate = useNavigate();
    const {backendurl,isLoggedin , setisloggedin} =useContext(content);
    

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

   const handleSubmit = async (e) => {
    e.preventDefault();
        axios.defaults.withCredentials = true;
      const {data} = await axios.post(backendurl + 'api/auth/login', formData )
      try {
         if(data.success){
        
        setMessage('Registration successful! Redirecting to dashboard...');
        setisloggedin(true);
        setuserdata(data.chef);
        navigate('/userdashboard');
      }
      else{
        setMessage(data.message);
      }
        
      } catch (error) {
        
        setMessage('error occured');
        
      }
     
      

    
   }

    return (
        <div className={`auth-container ${isSignUp ? "right-panel-active" : ""}`}>
            {/* Sign In Form */}
            <div className="form-container sign-in-container">
                <form onSubmit={handleSubmit}>
                    <h2>Sign In</h2>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit">Sign In</button>
                    <p>
                        Don’t have an account?{" "}
                        <span className="link" onClick={() => setIsSignUp(true)}>
                            Sign Up
                        </span>
                    </p>
                </form>
            </div>

            {/* Sign Up Form */}
            <div className="form-container sign-up-container">
                <form onSubmit={handleSubmit}>
                    <h2>Create Account</h2>
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required={isSignUp}
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit">Sign Up</button>
                    <p>
                        Already have an account?{" "}
                        <span className="link" onClick={() => setIsSignUp(false)}>
                            Sign In
                        </span>
                    </p>
                </form>
            </div>

            {/* Overlay with Images */}
            <div className="overlay-container">
                <div className="overlay">
                    <div className="overlay-panel overlay-left">
                        <img src={leftImage} alt="Tasty Food" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AuthPageWithImage;

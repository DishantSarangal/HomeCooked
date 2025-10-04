import React, {  useContext, useState } from "react";
import { FiZap } from "react-icons/fi";
import "./Newuser.css";
import {  useNavigate } from "react-router-dom"; 
import axios from "axios";
import {content} from "../../context" ;

export default function NewUserForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password : "",
    gstin: "",
    pan: "",
    address: "",
    city: "",
    cuisine: ""
  });
  const {backendurl , setisregisteraschef , setchefdata}= useContext(content);
  const [message , setMessage] = useState("");
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      axios.defaults.withCredentials = true;
      const {data} = await axios.post(backendurl + 'api/auth/registeraschef', formData )
      if(data.success){
        
        setMessage('Registration successful! Redirecting to dashboard...');
        setisregisteraschef(true);
        setchefdata(data.chef);
        navigate('/chefdashboard');
      }
      else{
        setMessage(data.message);
      }
      

   
    } catch (err) {
      console.error(err);
      alert(" Server error while registering");
    }
  };

  return (

    <div className="new-user-page">
      

      <div className="form-wrapper">
        <div className="glow-icon">
          <FiZap size={60} />
        </div>

        <form className="registration-form" onSubmit={handleSubmit}>
          <h2>New User Registration</h2>

          {/* Input 'name' attributes are now lowercase to match the state */}
          <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
          <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
          <input type="text" name="gstin" placeholder="GSTIN" value={formData.gstin} onChange={handleChange} />
          <input type="text" name="pan" placeholder="PAN" value={formData.pan} onChange={handleChange} />
          <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
          <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} />
          <input type="text" name="cuisine" placeholder="Cuisine" value={formData.cuisine} onChange={handleChange} />
        

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}
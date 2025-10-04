import axios from "axios";
import { useContext , useState } from "react";

export const content = createContext();

export const ContextProvider = (props) => {
  const backendurl = import.meta.env.VITE_BACKEND_URL;

  const [isloggedin, setisloggedin] = useState(false);
  const [userdata, setuserdata] = useState(null);
  const [isregister, setisregister] = useState(false);
  const [isregisteraschef, setisregisteraschef] = useState(false);
  const [sellerdata , setchefdata] = useState(false);


  const value ={
    backendurl,
    isloggedin , setisloggedin ,
    userdata , setuserdata,
    isregister , setisregister,
    isregisteraschef , setisregisteraschef ,
    sellerdata , setchefdata
  }
    return <content.Provider value={value}>{props.children}</content.Provider>;
}
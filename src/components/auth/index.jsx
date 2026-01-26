import React, { useEffect, useState } from 'react'
import { maintenanceRequest } from '../../UrlConstrants/Url'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


const Login = ({setShowToast , showToast}) => {
    const navigate = useNavigate();
    const [formData, setFromData] = useState({
        email: "",
        password: ""
    })


    useEffect(() => {
      setShowToast(true);
    
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 1500); 
    
      return () => clearTimeout(timer);
    }, []);
        

    const hi = (e) =>{
        const {name , value} = e.target
        setFromData((prev)=>({
            ...prev ,
            [name]:value
        }))
    }
    const hs = async(e) =>{
        e.preventDefault();
       console.log(formData);
       try {
        let api = `${maintenanceRequest}/login`
        let res = await axios.post(api , formData);
        let token = 
         res.data.token;
          localStorage.setItem("Token", token)
    alert("Login successfull!");
    navigate('/dashboard')
   
       } catch (error) {
        console.error("Error :", error.response ? error.response.data : error.message);
    alert("Login Failed");
       }
       
    }
    return (
<>
{showToast ? (
<div className="fixed inset-0 flex items-center justify-center z-50">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-green-600 font-medium">
        Welcome to Resident Maintenance Request Portal
      </p>
    </div>
  </div>
):(
  <form className="max-w-md mx-auto mt-10 p-4 border rounded-lg  space-y-2">
                <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="w-full border rounded px-3 py-2 "
                        value={formData.email}
                        onChange={hi}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Password</label>
                    <input
                        type="text"
                        name="password"
                        className="w-full border rounded px-3 py-2 "
                        value={formData.password}
                        onChange={hi}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                    onClick={hs}
                >
                    Submit
                </button>
            </form>)
}</>
    )
}

export default Login
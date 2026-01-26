import axios from "axios";
import React, { useEffect, useState } from "react";
import { maintenanceRequest } from "../UrlConstrants/Url";

const Home = ({setShowToast , showToast}) => {
    
    const [fromdata , setFormData] = useState({
        name:"",
        email:"",
        unitnumber:"",
        service:"",
        summary:"",
        details:""

    })


useEffect(() => {
  setShowToast(true);

  const timer = setTimeout(() => {
    setShowToast(false);
  }, 1500); 

  return () => clearTimeout(timer);
}, []);
    

    const hi = (e) =>{
const {name , value} = e.target ;
console.log(name , value);
setFormData((prev)=>({
    ...prev,
    [name]:value
}))
}

const hs = async(e) =>{
    e.preventDefault();
 try {
    let api = `${maintenanceRequest}/maintenance-requests`; 
    let res = await axios.post(api, fromdata);
    console.log("Response from server:", res.data);
    alert("Request submitted successfully!");
  } catch (error) {
    console.error("Error submitting request:", error.response ? error.response.data : error.message);
    alert("Failed to submit request");
  }
};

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
            <div className="block text-lg font-medium mb-1 max-w-md  mx-auto">
       
            <form className="max-w-md mx-auto mt-10 p-4 border rounded-lg  space-y-2">
                <div>
                    <label className="block text-sm font-medium mb-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        className="w-full border rounded px-3 py-2 "
                        value={fromdata.name}
                        onChange={hi}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="w-full border rounded px-3 py-2 "
                        value={fromdata.email}
                        onChange={hi}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Unit Number</label>
                    <input
                        type="number"
                        name="unitnumber"
                        className="w-full border rounded px-3 py-2 "
                        value={fromdata.unitnumber}
                        onChange={hi}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Service Type</label>
                    <select
                        name="service"
                        className="w-full border rounded px-3 py-2 bg-white "
                        value={fromdata.service}
                        onChange={hi}
                    >
                        <option value="">Select service</option>
                        <option value="plumbing">Plumbing</option>
                        <option value="electrical">Electrical</option>
                        <option value="carpentry">Carpentry</option>
                        <option value="cleaning">Cleaning</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Summary</label>
                    <input
                        type="text"
                        name="summary"
                        className="w-full border rounded px-3 py-2 "
                        value={fromdata.summary}
                        onChange={hi}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">
                        Details <span className="text-gray-400">(optional)</span>
                    </label>
                    <textarea
                        name="details"
                        rows="2"
                        className="w-full border rounded px-3 py-2 resize-none "
                        value={fromdata.details}
                        onChange={hi}
                    ></textarea>
                </div>


                <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                   onClick={hs}
                >
                    Submit
                </button>
                
            </form>
             </div>
)}
        </>
    );
};

export default Home;

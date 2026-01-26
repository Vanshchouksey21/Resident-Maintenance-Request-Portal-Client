import axios from "axios";
import { useEffect, useState } from "react";
import { maintenanceRequest } from "../../../UrlConstrants/Url";
import { useNavigate } from "react-router-dom";


const AdminDashboard = () => {
  const [data, setData] = useState([])
  const navigate = useNavigate();

      const fetchData = async () => {
      try {
        const token = localStorage.getItem("Token");
        console.log(token);

        const res = await axios.get(
          `${maintenanceRequest}/maintenance-requests`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );


        console.log(res.data);
        setData(res.data.data)
      } catch (err) {
        alert("Unauthorized");
        navigate("/login")
      }
    };


  useEffect(() => {
    fetchData();
  }, []);

  console.log(data);


const hc = async (item) => {
  const confirmClose = window.confirm(
    "Are you sure you want to close this maintenance request?"
  );

  if (!confirmClose) return; 

  console.log(item._id);
  let api = `${maintenanceRequest}/close/${item._id}`;

  try {
    let res = await axios.put(api);
    if (res.data.success) {
      
      alert("Request closed successfully ");
      fetchData();
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong ");
  }


};

  const hl = () =>{
    localStorage.removeItem('Token');
    alert("Loging out ..")
    navigate("/");

  }
  

  return (
    <div className="mx-auto">
      <div className="flex space-x-140">
        <h1 className="text-xl font-semibold mb-4">
          Admin Dashboard
        </h1>

        <button
        onClick={hl}>Logout</button>
      </div>

      <div className="w-70">
        <table className="w-full border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-2 py-1">S.No</th>
              <th className="border px-2 py-1">Name</th>
              <th className="border px-2 py-1">Email</th>
              <th className="border px-2 py-1">Unit</th>
              <th className="border px-2 py-1">Service</th>
              <th className="border px-2 py-1">Summary</th>
              <th className="border px-2 py-1">Details</th>
              <th className="border px-2 py-1">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="text-center">
                <td className="border px-2 py-1">{index + 1}</td>
                <td className="border px-2 py-1">{item.name}</td> 
                <td className="border px-2 py-1">{item.email}</td>
                <td className="border px-2 py-1">{item.unitnumber}</td>
                <td className="border px-2 py-1">{item.service}</td>
                <td className="border px-2 py-1">{item.summary}</td>
                <td className="border px-2 py-1">{item.details}</td>
                <td className="border px-2 py-1">
                  {
                    !item.status ?(
                      <button className="w-20 bg-red-600 text-white py-2 rounded hover:bg-red-700 transition "
                    onClick={() => { hc(item) }}>Close</button>
                    ) :(
                      <span>Request Closed Successfully </span>
                    )
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
};

export default AdminDashboard;

import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();
  return (
    <div className="bg-red-500 h-10 flex justify-between items-center px-5">
      <h1 className="font-semibold text-sm md:text-base">
Resident Maintenance Request Portal
</h1>
      <button className="cursor-pointer" onClick={()=>{navigate("/")}}>
        Home
      </button>
      <button className="cursor-pointer" onClick={()=>{navigate("/login")}}>
        Home
      </button>
    </div>
  );
};

export default Navbar;
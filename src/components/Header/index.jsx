import { useNavigate } from "react-router-dom";
import Icon from '@mdi/react';
import { mdiAccount } from '@mdi/js';

const Navbar = () => {
    const navigate = useNavigate();
  return (
    <div className="bg-red-500 h-10 flex justify-between items-center px-5">
      <h1 className="font-semibold text-sm md:text-base">
Resident Maintenance Request Portal
</h1>
<div className="flex items-center gap-8">
  <button className="cursor-pointer" onClick={() => navigate("/")}>
    Home
  </button>

  <button className="cursor-pointer" onClick={() => navigate("/login")}>
    <Icon path={mdiAccount} size={1} />
  </button>
</div>
    </div>
  );
};

export default Navbar;
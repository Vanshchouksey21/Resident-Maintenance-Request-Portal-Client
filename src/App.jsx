import React, { useState } from "react";
import Home from "./components";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/auth";
import AdminDashboard from "./components/auth/components";
import Navbar from "./components/Header";
import Footer from "./components/Footer";

const App = () => {
  const [showToast, setShowToast] = useState(false);
  return (
    <>
      
      <BrowserRouter>
       <Navbar/>
        <Routes>
         
          <Route path="/" element={<Home setShowToast={setShowToast} showToast={showToast}/>}>
          </Route>
           <Route path="/login" element={<Login setShowToast={setShowToast} showToast={showToast} />}/>
          <Route path="/dashboard" element={<AdminDashboard/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  );
};

export default App;

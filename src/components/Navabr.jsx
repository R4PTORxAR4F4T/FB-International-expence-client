import React from 'react';
import { Link, useNavigate } from "react-router-dom";

const Navabr = () => {

    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    
    return (
        <nav className="bg-gray-800 text-white p-4 flex justify-between">
      <h1 className="font-bold text-lg">Expense Tracker</h1>
      <div className="space-x-4">
        {token ? (
          <>
            <Link to="/">Home</Link>
            <Link to="/dashboard">Dashboard</Link>
            <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
    );
};

export default Navabr;
import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import Navabr from './Navabr';

const Register = () => {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await api.post("/register", { username, email, password });
            alert("Registration successful");
            navigate("/login");
        } catch (err) {
            alert(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <>
        <Navabr></Navabr>
        <div className="max-w-md mx-auto mt-10 bg-white shadow p-6 rounded">
            <h2 className="text-xl font-bold mb-4">Register</h2>
            <form onSubmit={handleRegister} className="space-y-4">
                <input className="w-full border p-2" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
                <input className="w-full border p-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" className="w-full border p-2" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button className="bg-green-500 text-white px-4 py-2 rounded">Register</button>
            </form>
        </div>
        </>
    );
};

export default Register;
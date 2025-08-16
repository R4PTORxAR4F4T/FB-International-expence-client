// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";
import Navabr from "./Navabr";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    try {
      const res = await api.get("/expenses");
      setExpenses(res.data);
    } catch (err) {
      console.error("Error fetching expenses:", err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <>
      <Navabr></Navabr>
      <div className="max-w-4xl mx-auto mt-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Dashboard</h1>
        </div>

        {/* Graph will go here */}
        <div className="bg-white shadow p-4">
          <p className="text-gray-500">Graph coming soon...</p>
        </div>
      </div>
    </>
  );
}

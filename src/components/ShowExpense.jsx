// src/pages/ShowExpense.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";

  export default function ShowExpense() {
    const [expenses, setExpenses] = useState([]);
    const navigate = useNavigate();

    const [filters, setFilters] = useState({
    category: "",
    startDate: "",
    endDate: "",
  });

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleFilterApply = async () => {
    try {
      const queryObj = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v && v.trim() !== "")
      );

      const query = new URLSearchParams(queryObj).toString();

      const res = await api.get(`/expenses?${query}`);
      setExpenses(res.data);

      console.log("Applying filters:", filters);
      console.log("Requesting:", `/expenses?${query}`);
      console.log(res.data);

    } catch (err) {
      console.error(err);
      alert("Error fetching filtered expenses");
    }
  };


  const categories = [...new Set(expenses.map(exp => exp.category))];

  const fetchExpenses = async () => {
    try {
      const res = await api.get("/expenses");
      setExpenses(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login");
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      try {
        await api.delete(`/expenses/${id}`);
        fetchExpenses();
      } catch (err) {
        alert(err.response?.data?.message || "Error deleting expense");
      }
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">All Expenses</h1>
        <Link to="/add-expense" className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Expense
        </Link>
      </div>

      <div className="mb-4 flex gap-2 items-end">
        <div>
          <label>Category</label>
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            className="border px-2 py-1 rounded"
          >
            <option value="">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Start Date</label>
          <input
            type="date"
            name="startDate"
            value={filters.startDate}
            onChange={handleFilterChange}
            className="border px-2 py-1 rounded"
          />
        </div>
        <div>
          <label>End Date</label>
          <input
            type="date"
            name="endDate"
            value={filters.endDate}
            onChange={handleFilterChange}
            className="border px-2 py-1 rounded"
          />
        </div>
        <button
          onClick={handleFilterApply}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Apply Filter
        </button>
        <button
          onClick={() => {
            setFilters({ category: "", startDate: "", endDate: "" });
            fetchExpenses();
          }}
          className="bg-gray-400 text-white px-4 py-2 rounded"
        >
          Reset
        </button>
      </div>


      <h2 className="mb-2 font-bold">Total: {total} BDT</h2>
      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Amount</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((exp) => (
            <tr key={exp._id}>
              <td className="border p-2">{exp.title}</td>
              <td className="border p-2">{exp.amount}</td>
              <td className="border p-2">{exp.category}</td>
              <td className="border p-2">
                {new Date(exp.date).toLocaleDateString()}
              </td>
              <td className="border p-2 space-x-2">
                <Link to={`/edit/${exp._id}`} className="bg-yellow-400 px-2 py-1 rounded">
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(exp._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import { useState } from "react";
import api from "../api/api";
import Navabr from "./Navabr";

export default function AddExpenseForm() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/expenses", { title, amount, category, date });
      setTitle("");
      setAmount("");
      setCategory("");
      setDate("");
      alert("Expense added successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Error adding expense");
      console.log(err);
    }
  };

  return (
    <>
      <Navabr></Navabr>
      <form onSubmit={handleSubmit} className="space-y-3 bg-gray-100 p-4 rounded">
        <h2 className="font-bold text-lg">Add Expense</h2>
        <input className="w-full border p-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input type="number" className="w-full border p-2" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <input className="w-full border p-2" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)}/>
        <input type="date" className="w-full border p-2" value={date} onChange={(e) => setDate(e.target.value)} />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Add Expense</button>
      </form>
    </>
  );
}

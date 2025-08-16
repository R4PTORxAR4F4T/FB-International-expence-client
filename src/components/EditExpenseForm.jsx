import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

export default function EditExpenseForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const fetchExpense = async () => {
      const res = await api.get("/expenses");
      const exp = res.data.find(e => e._id === id);
      if (exp) {
        setTitle(exp.title);
        setAmount(exp.amount);
        setCategory(exp.category);
        setDate(exp.date?.split("T")[0]);
      }
    };
    fetchExpense();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.patch(`/expenses/${id}`, { title, amount, category, date });
      alert("Expense updated successfully");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Error updating expense");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-6">
      <h2 className="text-xl font-bold mb-4">Edit Expense</h2>
      <form onSubmit={handleUpdate} className="space-y-3">
        <input className="w-full border p-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input type="number" className="w-full border p-2" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <input className="w-full border p-2" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
        <input type="date" className="w-full border p-2" value={date} onChange={(e) => setDate(e.target.value)} />
        <button className="bg-green-600 text-white px-4 py-2 rounded">Update</button>
      </form>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function AddTask() {
  const [form, setForm] = useState({ title: "", dueDate: "" });
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("title", form.title);
      data.append("dueDate", form.dueDate);
      if (file) data.append("attachment", file);

      await api.post("/tasks", data, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      navigate("/tasks");
    } catch (err) {
      alert(err.response?.data?.message || "Task creation failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-10 rounded shadow-md w-full max-w-lg mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">Add Task</h2>
        <form className="flex flex-col gap-4" onSubmit={submit}>
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="border p-3 rounded"
            required
          />
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            className="border p-3 rounded"
            required
          />
          <input
            type="file"
            accept="image/png, image/jpeg, application/pdf"
            onChange={(e) => setFile(e.target.files[0])}
            className="border p-3 rounded"
          />
          <button className="bg-green-500 text-white p-3 rounded hover:bg-green-600">
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}

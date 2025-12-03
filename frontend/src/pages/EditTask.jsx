import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    status: "todo",
  });

  const [file, setFile] = useState(null);

  // Fetch existing task details
  useEffect(() => {
    api
      .get(`/tasks/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => {
        const t = res.data;
        setForm({
          title: t.title,
          description: t.description || "",
          dueDate: t.dueDate?.split("T")[0],
          status: t.status,
        });
      });
  }, [id]);

  // Form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit update request
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("dueDate", form.dueDate);
    data.append("status", form.status);

    if (file) data.append("attachment", file);

    await api.put(`/tasks/${id}`, data, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });

    navigate("/tasks");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-xl p-8 w-full max-w-lg"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Edit Task</h2>

        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={form.title}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg mb-4"
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg mb-4"
        />

        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg mb-4"
          required
        />

        {/* STATUS DROPDOWN */}
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg mb-4"
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        {/* File Upload */}
        <input
          type="file"
          accept="image/png, image/jpeg, application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-3 rounded mb-4 w-full"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
        >
          Update Task
        </button>
      </form>
    </div>
  );
}

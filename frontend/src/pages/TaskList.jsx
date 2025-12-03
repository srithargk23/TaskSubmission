import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  const loadTasks = async () => {
    try {
      const res = await api.get("/tasks", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setTasks(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to fetch tasks");
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const markComplete = async (id) => {
    await api.put(`/tasks/${id}`, { status: "completed" });
    loadTasks(); // reload all
  };

  const filteredTasks =
    filter === "all"
      ? tasks
      : tasks.filter((t) => t.status === filter);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Tasks</h2>
        <button
          className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700"
          onClick={() => navigate("/add-task")}
        >
          Add Task
        </button>
      </div>

      {/* FILTER BUTTONS */}
      <div className="flex gap-3 mb-6">
        {["all", "todo", "in-progress", "completed", "overdue"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-lg text-sm font-medium shadow 
              ${
                filter === s
                  ? "bg-black text-white"
                  : "bg-white text-gray-700 hover:bg-gray-200"
              }`}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {/* TASK GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTasks.map((task) => (
          <div
            key={task._id}
            className={`p-5 rounded-xl shadow-lg bg-white border hover:shadow-xl transition 
              ${
                task.status === "overdue"
                  ? "border-red-400 bg-red-50"
                  : "border-gray-200"
              }`}
          >
            <h3 className="text-xl font-semibold mb-2">{task.title}</h3>

            <p className="text-gray-600 text-sm mb-1">
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </p>

            <p className="capitalize font-medium mb-4">
              Status:{" "}
              <span
                className={`px-2 py-1 rounded text-sm
                  ${
                    task.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : task.status === "overdue"
                      ? "bg-red-100 text-red-700"
                      : task.status === "in-progress"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
              >
                {task.status}
              </span>
            </p>

            {/* COMPLETE BUTTON */}
            {task.status !== "completed" && (
              <button
                onClick={() => markComplete(task._id)}
                className="bg-green-600 text-white px-3 py-2 rounded-lg shadow hover:bg-green-700"
              >
                Mark Completed
              </button>
            )}

            {/* Attachment */}
            {task.attachment && (
              <a
                href={`http://localhost:5000/${task.attachment}`}
                target="_blank"
                className="text-blue-600 underline block mt-3"
              >
                View Attachment
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TaskList from "./pages/TaskList";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/tasks" element={<TaskList />} />
      <Route path="/add-task" element={<AddTask />} />
      <Route path="/edit/:id" element={<EditTask />} />
      <Route path="*" element={<Login />} /> {/* fallback */}
    </Routes>
  );
}

export default App;

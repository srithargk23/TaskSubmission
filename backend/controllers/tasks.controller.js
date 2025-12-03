import Task from "../models/Task.js";

export const getTasks = async (req, res, next) => {
  console.log("USER FROM TOKEN:", req.user);
  try {
    const tasks = await Task.find({ userId: req.user }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const { title, dueDate } = req.body;   // ✔ IMPORT THIS
    console.log("BODY:", req.body);
    console.log("USER:", req.user);

    const task = await Task.create({
      userId: req.user,                    // ✔ must be userId
      title,
      dueDate,
      attachment: req.file?.path
    });

    res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (req.file) data.attachment = req.file.path;

    const task = await Task.findOneAndUpdate(
  { _id: req.params.id, userId: req.user },
  data,
  { new: true }
);

    res.json(task);
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    await Task.findOneAndDelete({ _id: req.params.id, userId: req.user });
    res.json({ message: "Task deleted" });
  } catch (err) {
    next(err);
  }
};

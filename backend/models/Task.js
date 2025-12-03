import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },

    status: {
      type: String,
      enum: ["todo", "in-progress", "completed", "overdue"],
      default: "todo"
    },

    dueDate: { type: Date, required: true },
    attachment: { type: String },

    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

export default mongoose.models.Task || mongoose.model("Task", TaskSchema);

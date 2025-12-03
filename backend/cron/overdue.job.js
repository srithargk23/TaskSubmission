import cron from "node-cron";
import Task from "../models/Task.js";

cron.schedule("0 0 * * *", async () => {
  console.log("Cron Running: Checking overdue tasks...");

  const now = new Date();

  try {
    const result = await Task.updateMany(
      {
        status: { $ne: "completed" },
        dueDate: { $lt: now }
      },
      { status: "overdue" }
    );

    console.log("Cron updated:", result.modifiedCount);
  } catch (err) {
    console.error("Cron Error:", err);
  }
});

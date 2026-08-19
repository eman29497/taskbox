"use client";
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "./redux/store";
import { addTask, deleteTask, updateTaskState } from "./redux/taskSlice";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

interface TaskItem {
  id: string;
  title: string;
  state: string;
}

export default function Home() {
  const [taskTitle, setTaskTitle] = useState("");
  const tasks = useSelector((state: RootState) => state.taskbox.tasks);
  const dispatch = useDispatch();

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    dispatch(addTask(taskTitle));
    setTaskTitle("");
  };

  return (
    <div className="min-h-screen bg-slate-200 text-slate-800 flex flex-col justify-between">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-10 w-full">
        <h1 className="text-3xl font-extrabold mb-6 text-slate-900">Taskbox Pro Dashboard</h1>
        
        <form onSubmit={handleAddTask} className="flex gap-3 mb-8">
          <input
            type="text"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="Enter a new task..."
            className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 shadow-sm"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition shadow-md"
          >
            Add Task
          </button>
        </form>

        <div className="space-y-3">
          {tasks.length === 0 ? (
            <p className="text-slate-500 text-center py-10">No tasks found.</p>
          ) : (
            tasks.map((task: TaskItem) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-4 rounded-xl bg-white border border-slate-300 shadow-sm"
              >
                <span className="text-slate-800 font-medium">{task.title}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      dispatch(
                        updateTaskState({
                          id: task.id,
                          newTaskState:
                            task.state === "TASK_PINNED"
                              ? "TASK_INBOX"
                              : "TASK_PINNED",
                        })
                      )
                    }
                    className={`px-3 py-1 text-xs font-semibold rounded-lg border transition ${
                      task.state === "TASK_PINNED"
                        ? "bg-amber-100 text-amber-700 border-amber-300"
                        : "bg-slate-100 text-slate-700 border-slate-300"
                    }`}
                  >
                    {task.state === "TASK_PINNED" ? "Unpin" : "Pin"}
                  </button>
                  <button
                    onClick={() => dispatch(deleteTask(task.id))}
                    className="px-3 py-1 text-xs font-semibold bg-rose-100 text-rose-700 border border-rose-300 rounded-lg hover:bg-rose-200 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
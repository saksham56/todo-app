"use client";
import { useState } from "react";
export default function Home() {
  const [text, setText] = useState("");

  const [tasks, setTasks] = useState<string[]>([]);

  function addTask() {
    if (text === "") return;

    setTasks([...tasks, text]);

    setText("");
  }
  function deleteTask(number: number) {
    setTasks(tasks.filter((task, i) => i !== number));
  }
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">My To-Do List</h1>
      <p className="mt-2">You have {tasks.length} tasks</p>
      {tasks.length === 0 ? (
  <p className="mt-4">Nothing to do 🎉</p>
) : (
  <p className="mt-4">Keep going! 💪</p>
)}

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a task..."
        className="mt-4 rounded border bg-white px-3 py-2 text-black"
      />

      <button
        onClick={addTask}
        className="ml-2 rounded bg-blue-500 px-4 py-2 text-white"
      >
        Add
      </button>

      <ul className="mt-4 list-disc pl-6">
        {tasks.map((task, i) => (
          <TaskItem key={i} task={task} onDelete={() => deleteTask(i)} />
        ))}
      </ul>
    </main>
  );
}
function TaskItem({ task, onDelete }: { task: string; onDelete: () => void }) {
  return (
    <li className="mt-2 rounded bg-gray-800 px-3 py-2">
      {task}
      <button onClick={onDelete} className="ml-2">
        ❌
      </button>
    </li>
  );
}

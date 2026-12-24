"use client";
import { useState } from "react";
type Task = {
  
text: string;
  
done: boolean;
};
export default function Home() {
  
const [text, setText] = useState("");
  
const [tasks, setTasks] = useState<Task[]>([]);
  
function addTask() {
    
if (text === "") return;
    
setTasks([...tasks, { text: text, done: false }]);
    
setText("");
  
}
  
function deleteTask(number: number) {
    
setTasks(tasks.filter((task, i) => i !== number));
  
}
  
function toggleTask(number: number) {
    
setTasks(
      
tasks.map((task, i) =>
        
i === number ? { ...task, done: !task.done } : task
      
)
    
);
  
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
      
<ul className="mt-4 space-y-2">
        
{tasks.map((task, i) => (
          
<TaskItem
            
key={i}
            
task={task}
            
onToggle={() => toggleTask(i)}
            
onDelete={() => deleteTask(i)}
          
/>
        
))}
      
</ul>
    
</main>
  
);
}
function TaskItem({
  
task,
  
onToggle,
  
onDelete,
}: {
  
task: Task;
  
onToggle: () => void;
  
onDelete: () => void;
}) {
  
return (
    
<li className="rounded bg-gray-800 px-3 py-2">
      
<button onClick={onToggle} className="mr-2">
        
{task.done ? "✅" : "⬜"}
      
</button>
      
<span className={task.done ? "line-through text-gray-400" : ""}>
        
{task.text}
      
</span>
      
<button onClick={onDelete} className="ml-2">
        
❌
      
</button>
    
</li>
  
);
}
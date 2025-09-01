
import React, { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const App = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await fetch('http://localhost:5000/tasks');
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (title) => {
    const res = await fetch('http://localhost:5000/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    const newTask = await res.json();
    setTasks(prev => [...prev, newTask]);
  };

  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/tasks/${id}`, { method: 'DELETE' });
    setTasks(prev => prev.filter(task => task._id !== id));
  };

  const completeTask = async (id) => {
    const res = await fetch(`http://localhost:5000/tasks/${id}`, {
      method: 'PATCH',
    });
    const updated = await res.json();
    setTasks(prev => prev.map(task => task._id === id ? updated : task));
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-linear-to-r/srgb from-indigo-500 to-teal-400 p-6">
      <h1 className="text-3xl font-bold mb-10 text-center text-gray-900 border-2 border-gray-900 p-5 rounded-2xl">Task-Flow Manager</h1>
      <TaskForm addTask={addTask} />
      <TaskList tasks={tasks} deleteTask={deleteTask} completeTask={completeTask} />
    </div>
  );
};

export default App;

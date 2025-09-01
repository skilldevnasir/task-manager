import React, { useState } from 'react';

const TaskForm = ({ addTask }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    addTask(title);
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex mb-4 w-10/12">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter a task"
        className="flex-grow px-4 py-2 border-2 border-gray-700 rounded-l-md"
      />
      <button type="submit" className="bg-gray-700 text-white px-4 py-2 rounded-r-md hover:bg-emerald-800 font-semibold cursor-pointer">
        Add
      </button>
    </form>
  );
};

export default TaskForm;

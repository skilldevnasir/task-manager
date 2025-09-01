import React from 'react';

const TaskList = ({ tasks, deleteTask, completeTask }) => {
  return (
    <ul className='w-10/12'>
      {tasks.map((task) => (
        <li key={task._id} className="bg-white p-4 mb-2 rounded shadow flex justify-between items-center">
          <span className={task.status === 'completed' ? 'line-through text-gray-500' : ''}>
            {task.title}
          </span>
          <div className="flex space-x-4">
            {task.status !== 'completed' && (
              <button onClick={() => completeTask(task._id)} className="text-green-500 hover:text-blue-500 cursor-pointer">Complete</button>
            )}
            <button onClick={() => deleteTask(task._id)} className="text-red-400 hover:text-red-700 cursor-pointer">Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;

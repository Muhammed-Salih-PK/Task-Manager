import React, { useState, useEffect } from "react";
import { FaCircleCheck, FaCircleExclamation } from "react-icons/fa6";

const TodoForm = ({ editTodo, addOrUpdateTodo, onCancel }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("pending");
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("success"); // 'success' or 'error'

  useEffect(() => {
    if (editTodo) {
      setTitle(editTodo.title);
      setContent(editTodo.content);
      setStatus(editTodo.status);
    } else {
      setTitle("");
      setContent("");
      setStatus("pending");
    }
  }, [editTodo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addOrUpdateTodo({ title, content, status }, editTodo?._id);

      setMessage(editTodo ? "Task updated successfully!" : "Task added successfully!");
      setMessageType("success");
      setTimeout(() => setMessage(null), 2000);

      if (!editTodo) {
        setTitle("");
        setContent("");
        setStatus("pending");
      }
    } catch (err) {
      setMessage("Something went wrong!");
      setMessageType("error");
      setTimeout(() => setMessage(null), 2000);
    }
  };

  return (
    <section className='bg-white rounded-xl shadow-md p-6 h-fit'>
      <h2 className='text-xl font-semibold text-gray-800 mb-4'>{editTodo ? "Edit Task" : "Add New Task"}</h2>

      {message && (
        <div className={`mb-3 p-3 rounded-lg flex items-center gap-2 ${
          messageType === "success" 
            ? "bg-green-100 text-green-700" 
            : "bg-red-100 text-red-700"
        }`}>
          <span className='text-lg'>
            {messageType === "success" ? <FaCircleCheck /> : <FaCircleExclamation />}
          </span>
          <span className='text-sm font-medium'>{message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className='space-y-4'>
        <input
          type='text'
          placeholder='Task title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
        />
        <textarea
          placeholder='Description'
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows='3'
          className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
        >
          <option value='pending'>Pending</option>
          <option value='in-progress'>In Progress</option>
          <option value='completed'>Completed</option>
        </select>
        <div className='flex space-x-3'>
          <button 
            type='submit' 
            className='flex-1 bg-indigo-600 text-white rounded-lg py-2 hover:bg-indigo-700 transition-colors'
          >
            {editTodo ? "Update Task" : "Add Task"}
          </button>
          {editTodo && (
            <button 
              type='button' 
              onClick={onCancel} 
              className='flex-1 bg-gray-200 rounded-lg py-2 hover:bg-gray-300 transition-colors'
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
};

export default React.memo(TodoForm);
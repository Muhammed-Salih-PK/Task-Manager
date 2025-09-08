import React from "react";
import { MdDeleteForever, MdEdit } from "react-icons/md";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  "in-progress": "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
};

const TodoItem = ({ todo, onEdit, onDelete }) => (
  <div className='border border-gray-200 bg-amber-50  rounded-lg p-4 hover:shadow-md transition '>
    <div className='flex justify-between'>
      <div className='flex-1'>
        <h3 className='font-semibold text-gray-800  text-lg mb-1'>{todo.title}</h3>
        <p className='text-gray-600  mb-3'>{todo.content}</p>
        <div className='flex items-center justify-between'>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[todo.status]}`}>{todo.status.replace("-", " ")}</span>
          <span className='text-xs text-gray-500'>
            {
              <span className='text-xs text-gray-500'>
                {todo.createdAt ? new Date(todo.createdAt).toLocaleDateString() : new Date().toLocaleDateString()}
              </span>
            }
          </span>
        </div>
      </div>
      <div className='flex flex-col space-y-2 ml-2'>
        <button onClick={() => onEdit(todo)} className='p-2 text-indigo-600 hover:bg-indigo-50 rounded-full transition'>
          <MdEdit />
        </button>
        <button onClick={() => onDelete(todo._id)} className='p-2 text-red-600 hover:bg-red-50 rounded-full transition'>
          <MdDeleteForever />
        </button>
      </div>
    </div>
  </div>
);

export default React.memo(TodoItem);

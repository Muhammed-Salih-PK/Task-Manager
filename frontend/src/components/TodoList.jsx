import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ todos, onEdit, onDelete }) => {
  if (!todos.length) return <p className='text-center text-gray-500  py-12'>No tasks found</p>;

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
      {todos.map((todo) => (
        <TodoItem key={todo._id} todo={todo} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default React.memo(TodoList);

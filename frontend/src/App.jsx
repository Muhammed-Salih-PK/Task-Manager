import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoFilter from "./components/TodoFilter";
import TodoList from "./components/TodoList";
import Footer from "./components/Footer";
import { useTodos } from "./hooks/useTodo";

const App = () => {
  const { todos, addOrUpdateTodo, deleteTodo, filteredTodos } = useTodos();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [editTodo, setEditTodo] = useState(null);

  // reset after update
  const handleAddOrUpdate = async (todo, editId) => {
    await addOrUpdateTodo(todo, editId);
    setEditTodo(null);
  };
  
  return (
    <div className={` min-h-screen w-full bg-gradient-to-br from-indigo-50 to-purple-50  py-8 px-4`}>
      <div className='max-w-6xl mx-auto'>
        <Header todos={todos} />
        <main className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          <TodoForm editTodo={editTodo} addOrUpdateTodo={handleAddOrUpdate} onCancel={() => setEditTodo(null)} />
          <div className='lg:col-span-2 space-y-8'>
            <TodoFilter setFilter={setFilter} setSearch={setSearch} currentFilter={filter} />
            <TodoList todos={filteredTodos(filter, search)} onEdit={setEditTodo} onDelete={deleteTodo} />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;

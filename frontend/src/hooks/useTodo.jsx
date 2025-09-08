import { useState, useEffect, useCallback } from "react";
import { addTodoAPI, deleteTodoAPI, fetchTodosAPI, updateTodoAPI } from "../api/todo";

export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchTodosAPI();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addOrUpdateTodo = async (todo, editId) => {
    try {
      if (editId) setTodos(todos.map((t) => (t._id === editId ? { ...t, ...todo } : t)));
      else setTodos([todo, ...todos]);

      if (editId) await updateTodoAPI(editId, todo);
      else await addTodoAPI(todo);
    } catch (err) {
      setError(err.message);
      fetchTodos(); // rollback
    }
  };

  const deleteTodo = async (id) => {
    setTodos(todos.filter((t) => t._id !== id));
    try {
      await deleteTodoAPI(id);
    } catch (err) {
      setError(err.message);
      fetchTodos(); // rollback
    }
  };

  const filteredTodos = (filter = "all", search = "", sortBy = "createdAt", order = "desc") => {
    let filtered = [...todos];
    if (filter !== "all") filtered = filtered.filter((t) => t.status === filter);
    if (search) filtered = filtered.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));
    filtered.sort((a, b) => (order === "asc" ? new Date(a[sortBy]) - new Date(b[sortBy]) : new Date(b[sortBy]) - new Date(a[sortBy])));
    return filtered;
  };

  return {
    todos,
    loading,
    error,
    fetchTodos,
    addOrUpdateTodo,
    deleteTodo,
    filteredTodos,
  };
};

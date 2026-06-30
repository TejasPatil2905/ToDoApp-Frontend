import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import {
  getAllTodos, createTodo, updateTodo,
  deleteTodo, searchTodos, getTodosByCategory
} from './services/todoService';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [editTodo, setEditTodo] = useState(null);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [error, setError] = useState('');

  useEffect(() => { fetchTodos(); }, []);

  const fetchTodos = async () => {
    try {
      const res = await getAllTodos();
      setTodos(res.data);
    } catch { setError('Failed to load todos!'); }
  };

  const handleSubmit = async (form) => {
    try {
      if (editTodo) {
        await updateTodo(editTodo.id, { ...form, priority: parseInt(form.priority), category: parseInt(form.category) });
        setEditTodo(null);
      } else {
        await createTodo({ ...form, priority: parseInt(form.priority), category: parseInt(form.category) });
      }
      fetchTodos();
      setActiveCategory('all');
      setSearch('');
    } catch { setError('Operation failed!'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this todo?')) return;
    try {
      await deleteTodo(id);
      fetchTodos();
    } catch { setError('Delete failed!'); }
  };

  const handleSearch = async (e) => {
    const keyword = e.target.value;
    setSearch(keyword);
    setActiveCategory('all');
    try {
      if (keyword.trim()) {
        const res = await searchTodos(keyword);
        setTodos(res.data);
      } else { fetchTodos(); }
    } catch { setError('Search failed!'); }
  };

  const handleCategoryFilter = async (category) => {
    setActiveCategory(category);
    setSearch('');
    try {
      if (category === 'all') { fetchTodos(); }
      else {
        const res = await getTodosByCategory(category);
        setTodos(res.data);
      }
    } catch { setError('Filter failed!'); }
  };

  return (
    <div className="app">
      <h1>📝 Todo App</h1>
      {error && <div className="error">{error}</div>}

      <TodoForm
        onSubmit={handleSubmit}
        editTodo={editTodo}
        onCancel={() => setEditTodo(null)}
      />

      <div className="controls">
        <input
          type="text" placeholder="🔍 Search todos..."
          value={search} onChange={handleSearch}
          className="search-input"
        />
        <div className="category-buttons">
          <button onClick={() => handleCategoryFilter('all')}
            className={activeCategory === 'all' ? 'active' : ''}>All</button>
          <button onClick={() => handleCategoryFilter(0)}
            className={activeCategory === 0 ? 'active' : ''}>💼 Work</button>
          <button onClick={() => handleCategoryFilter(1)}
            className={activeCategory === 1 ? 'active' : ''}>🏠 Personal</button>
        </div>
      </div>

      <p className="count">Total: {todos.length} todos</p>
      <TodoList todos={todos} onDelete={handleDelete} onEdit={setEditTodo} />
    </div>
  );
}

export default App;
import React, { useState, useEffect } from 'react';

const TodoForm = ({ onSubmit, editTodo, onCancel }) => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 1,
    category: 0,
    isCompleted: false
  });

  useEffect(() => {
    if (editTodo) setForm(editTodo);
  }, [editTodo]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return alert('Title is required!');
    onSubmit(form);
    setForm({ title: '', description: '', priority: 1, category: 0, isCompleted: false });
  };

  return (
    <div className="form-container">
      <h2>{editTodo ? 'Edit Todo' : 'Add New Todo'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text" name="title" placeholder="Title *"
          value={form.title} onChange={handleChange} required
        />
        <input
          type="text" name="description" placeholder="Description"
          value={form.description || ''} onChange={handleChange}
        />
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option value={0}>Low</option>
          <option value={1}>Medium</option>
          <option value={2}>High</option>
        </select>
        <select name="category" value={form.category} onChange={handleChange}>
          <option value={0}>Work</option>
          <option value={1}>Personal</option>
        </select>
        {editTodo && (
          <label>
            <input type="checkbox" name="isCompleted"
              checked={form.isCompleted} onChange={handleChange} />
            {' '}Completed
          </label>
        )}
        <div className="form-buttons">
          <button type="submit">{editTodo ? 'Update' : 'Add Todo'}</button>
          {editTodo && <button type="button" onClick={onCancel}>Cancel</button>}
        </div>
      </form>
    </div>
  );
};

export default TodoForm;
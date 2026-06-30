import React from 'react';

const priorityLabel = { 0: 'Low', 1: 'Medium', 2: 'High' };
const categoryLabel = { 0: 'Work', 1: 'Personal' };
const priorityColor = { 0: '#28a745', 1: '#fd7e14', 2: '#dc3545' };

const TodoItem = ({ todo, onDelete, onEdit }) => {
  return (
    <div className="todo-item" style={{ 
      borderLeft: `4px solid ${priorityColor[todo.priority]}`,
      opacity: todo.isCompleted ? 0.6 : 1
    }}>
      <div className="todo-header">
        <h3 style={{ textDecoration: todo.isCompleted ? 'line-through' : 'none' }}>
          {todo.title}
        </h3>
        <div className="badges">
          <span className="badge" style={{ background: priorityColor[todo.priority] }}>
            {priorityLabel[todo.priority]}
          </span>
          <span className="badge category">
            {categoryLabel[todo.category]}
          </span>
        </div>
      </div>
      {todo.description && <p>{todo.description}</p>}
      <div className="todo-footer">
        <span>{todo.isCompleted ? '✅ Completed' : '⏳ Pending'}</span>
        <div className="todo-actions">
          <button onClick={() => onEdit(todo)} className="btn-edit">Edit</button>
          <button onClick={() => onDelete(todo.id)} className="btn-delete">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
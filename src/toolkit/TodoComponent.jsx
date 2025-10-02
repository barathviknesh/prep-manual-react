// Redux Toolkit TodoComponent Example
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  addTodo, 
  toggleTodo, 
  removeTodo, 
  setFilter, 
  clearCompleted,
  selectFilteredTodos
} from './todoSlice';

function TodoComponent() {
  const [newTodo, setNewTodo] = useState('');
  const dispatch = useDispatch();
  
  // Get todos from state using the selector
  const filteredTodos = useSelector(selectFilteredTodos);
  const currentFilter = useSelector(state => state.todos.filter);
  
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      dispatch(addTodo(newTodo.trim()));
      setNewTodo('');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto', padding: '1rem' }}>
      <h2>Redux Toolkit Todo Example</h2>
      
      {/* Add Todo Form */}
      <form onSubmit={handleAddTodo} style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo..."
          style={{ padding: '0.5rem', width: '70%' }}
        />
        <button type="submit" style={{ padding: '0.5rem', marginLeft: '0.5rem' }}>
          Add
        </button>
      </form>
      
      {/* Filter Controls */}
      <div style={{ marginBottom: '1rem' }}>
        <button 
          onClick={() => dispatch(setFilter('all'))}
          style={{ 
            padding: '0.3rem 0.5rem', 
            marginRight: '0.5rem',
            backgroundColor: currentFilter === 'all' ? '#4CAF50' : '#f1f1f1'
          }}
        >
          All
        </button>
        <button 
          onClick={() => dispatch(setFilter('active'))}
          style={{ 
            padding: '0.3rem 0.5rem', 
            marginRight: '0.5rem',
            backgroundColor: currentFilter === 'active' ? '#4CAF50' : '#f1f1f1'
          }}
        >
          Active
        </button>
        <button 
          onClick={() => dispatch(setFilter('completed'))}
          style={{ 
            padding: '0.3rem 0.5rem',
            marginRight: '0.5rem',
            backgroundColor: currentFilter === 'completed' ? '#4CAF50' : '#f1f1f1'
          }}
        >
          Completed
        </button>
        <button 
          onClick={() => dispatch(clearCompleted())}
          style={{ padding: '0.3rem 0.5rem' }}
        >
          Clear Completed
        </button>
      </div>
      
      {/* Todo List */}
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {filteredTodos.map(todo => (
          <li 
            key={todo.id} 
            style={{
              padding: '0.5rem',
              marginBottom: '0.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              backgroundColor: '#f9f9f9',
              borderRadius: '4px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch(toggleTodo(todo.id))}
                style={{ marginRight: '0.5rem' }}
              />
              <span style={{ 
                textDecoration: todo.completed ? 'line-through' : 'none' 
              }}>
                {todo.text}
              </span>
            </div>
            <button 
              onClick={() => dispatch(removeTodo(todo.id))}
              style={{ padding: '0.2rem 0.5rem' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      
      {filteredTodos.length === 0 && (
        <p style={{ textAlign: 'center', color: '#888' }}>
          No todos found.
        </p>
      )}
    </div>
  );
}

export default TodoComponent;

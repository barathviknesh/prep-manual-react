// Redux Toolkit Todo Slice Example
import { createSlice } from '@reduxjs/toolkit';

const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    filter: 'all' // can be 'all', 'completed', 'active'
  },
  reducers: {
    // Add a new todo
    addTodo: (state, action) => {
      state.items.push({
        id: Date.now(),
        text: action.payload,
        completed: false
      });
    },
    // Toggle todo completion status
    toggleTodo: (state, action) => {
      const todo = state.items.find(todo => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    // Remove a todo
    removeTodo: (state, action) => {
      state.items = state.items.filter(todo => todo.id !== action.payload);
    },
    // Change the filter
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    // Clear completed todos
    clearCompleted: (state) => {
      state.items = state.items.filter(todo => !todo.completed);
    }
  }
});

export const { addTodo, toggleTodo, removeTodo, setFilter, clearCompleted } = todoSlice.actions;

// Selector to get filtered todos
export const selectFilteredTodos = state => {
  const { items, filter } = state.todos;
  switch (filter) {
    case 'completed':
      return items.filter(todo => todo.completed);
    case 'active':
      return items.filter(todo => !todo.completed);
    default:
      return items;
  }
};

export default todoSlice.reducer;

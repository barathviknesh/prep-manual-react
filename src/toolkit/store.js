// Redux Toolkit Store Example
import { configureStore } from '@reduxjs/toolkit';
import counterSlice from './counterSlice';
import todoSlice from './todoSlice';

const store = configureStore({
  reducer: {
    counter: counterSlice,
    todos: todoSlice
  },
});

export default store;

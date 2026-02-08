import { createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";

import { TodoFilter } from "@/lib/consts/filters";
import { Todo, todosInitialState } from "@/lib/consts/todo";
import { RootState } from "@/lib/store";
import { filterTodos } from "@/lib/utils";

export const todosSlice = createSlice({
  name: "todos",
  initialState: todosInitialState,
  reducers: {
    addTodo: (state, action: PayloadAction<{ id: string; text: string }>) => {
      state.todos.push({
        id: action.payload.id,
        text: action.payload.text,
        checked: false,
      });
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter((item) => item.id !== action.payload);
    },
    editTodo: (state, action: PayloadAction<{ id: string; text: string }>) => {
      const todo = state.todos.find((todo) => todo.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
      }
    },
    toggleTodo: (state, action: PayloadAction<string>) => {
      const todo = state.todos.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.checked = !todo.checked;
      }
    },
    toggleAll: (state) => {
      const isSomeActive = state.todos.some((todo) => !todo.checked);
      state.todos = state.todos.map((todo) => ({
        ...todo,
        checked: isSomeActive,
      }));
    },
    clearCompleted: (state) => {
      state.todos = state.todos.filter((todo) => !todo.checked);
    },
    switchFilter: (state, action: PayloadAction<TodoFilter>) => {
      state.filter = action.payload;
    },
    initializeTodos: (state, action: PayloadAction<Todo[]>) => {
      state.todos = action.payload;
    },
  },
});

export const {
  addTodo,
  deleteTodo,
  editTodo,
  toggleTodo,
  toggleAll,
  clearCompleted,
  switchFilter,
  initializeTodos,
} = todosSlice.actions;
export default todosSlice.reducer;

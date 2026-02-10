import { createSlice, nanoid, PayloadAction } from "@reduxjs/toolkit";

import { TodoFilter } from "@/lib/consts/filters";
import { Todo, todosInitialState } from "@/lib/consts/todo";

type EditTodo = Pick<Todo, "id" | "text">;

export const todosSlice = createSlice({
  name: "todos",
  initialState: todosInitialState,
  reducers: {
    addTodo: {
      reducer(state, action: PayloadAction<Todo>) {
        state.todos.push(action.payload);
      },
      prepare(text: string) {
        return {
          payload: { id: nanoid(), text, checked: false },
        };
      },
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter((item) => item.id !== action.payload);
    },
    editTodo: (state, action: PayloadAction<EditTodo>) => {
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

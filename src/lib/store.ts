import { configureStore, isAnyOf } from "@reduxjs/toolkit";

import todoReduser, {
  addTodo,
  deleteTodo,
  editTodo,
  toggleAll,
  toggleTodo,
} from "@/lib/features/todos/todosSlice";

import { listenerMiddleware, startAppListening } from "./listenerMiddleware";
import { saveTodosToLocalStorage } from "./utils";

startAppListening({
  matcher: isAnyOf(addTodo, toggleTodo, deleteTodo, editTodo, toggleAll),
  effect: (action, listenerApi) => {
    const state = listenerApi.getState();
    saveTodosToLocalStorage(state.todo.todos);
    console.log("saved to local storage");
  },
});

export const makeStore = () => {
  const store = configureStore({
    reducer: {
      todo: todoReduser,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().prepend(listenerMiddleware.middleware),
  });
  return store;
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

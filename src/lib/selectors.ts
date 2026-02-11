import { createSelector } from "@reduxjs/toolkit";

import { RootState } from "./store";
import { filterTodos } from "./utils";

export const selectTodos = (state: RootState) => state.todo.todos;
export const selectFilter = (state: RootState) => state.todo.filter;

export const selectHasTodos = createSelector(
  [selectTodos],
  (todos) => todos.length > 0,
);
export const selectFilteredTodos = createSelector(
  [selectTodos, selectFilter],
  (todos, filter) => filterTodos(todos, filter),
);
export const selectActiveTodosCount = createSelector(
  [selectTodos],
  (todos) => todos.filter((todo) => !todo.checked).length,
);
export const selectHasNoCompletedTodos = createSelector(
  [selectTodos],
  (todos) => todos.every((todo) => !todo.checked),
);

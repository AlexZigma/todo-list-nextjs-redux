import { TodoFilter } from "./filters";

export interface Todo {
  id: string;
  text: string;
  checked: boolean;
}

export interface TodosState {
  todos: Todo[];
  filter: TodoFilter;
}

export const todosInitialState: TodosState = {
  todos: [],
  filter: "all",
};

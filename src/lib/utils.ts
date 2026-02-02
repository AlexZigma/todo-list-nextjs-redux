import { TodoFilter } from "./consts/filters";
import { TODOS_STORAGE_KEY } from "./consts/localStorage";
import { Todo } from "./consts/todo";

export function makePluralCount(count: number): string {
  return `${count} item${count === 1 ? "" : "s"} left`;
}

export function filterTodos(
  todos: { id: string; text: string; checked: boolean }[],
  filter: TodoFilter,
) {
  switch (filter) {
    case "all":
      return todos;
    case "active":
      return todos.filter((todo) => !todo.checked);
    case "completed":
      return todos.filter((todo) => todo.checked);
    default:
      return [];
  }
}

export function saveTodosToLocalStorage(state: Todo[]) {
  localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(state));
}

export function loadTodosFromLocalStorage(): Todo[] {
  const storageTodos = localStorage.getItem(TODOS_STORAGE_KEY);
  if (!storageTodos) return [];

  try {
    const todoParsed = JSON.parse(storageTodos);
    return todoParsed;
  } catch {
    console.error("error while parse localStorage");
    return [];
  }
}

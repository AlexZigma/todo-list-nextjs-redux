import { TodoFilter } from "./consts/filters";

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

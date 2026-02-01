import { useMemo } from "react";

import { useAppSelector } from "@/lib/hooks";
import { filterTodos } from "@/lib/utils";

import { TodoItem } from "./TodoItem";

export default function TodoList() {
  const todos = useAppSelector((state) => state.todo.todos);
  const filter = useAppSelector((state) => state.todo.filter);

  const filteredTodos = useMemo(
    () => filterTodos(todos, filter),
    [todos, filter],
  );

  return (
    <ul>
      {filteredTodos.map((todo) => (
        <li key={todo.id}>
          <TodoItem todo={todo} />
        </li>
      ))}
    </ul>
  );
}

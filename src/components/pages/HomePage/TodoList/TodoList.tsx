import { useAppSelector } from "@/lib/hooks";
import { selectFilteredTodos } from "@/lib/selectors";

import TodoItem from "./TodoItem";

export default function TodoList() {
  const filteredTodos = useAppSelector(selectFilteredTodos);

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

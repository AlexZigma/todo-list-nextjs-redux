import { useAppSelector } from "@/lib/hooks";
import { selectFilteredTodos } from "@/lib/selectors";

import TodoItem from "./TodoItem";

export default function TodoList() {
  const filteredTodos = useAppSelector(selectFilteredTodos);
  return (
    <ul>
      {filteredTodos.map(({ id, text, checked }) => (
        <TodoItem id={id} text={text} checked={checked} key={id} />
      ))}
    </ul>
  );
}

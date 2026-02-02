import { KeyboardEvent, useState } from "react";

import Card from "@/components/commons/Card/Card";
import { addTodo, toggleAll } from "@/lib/features/todos/todosSlice";
import { useAppDispatch } from "@/lib/hooks";

import styles from "./todoHeader.module.scss";

export default function TodoHeader() {
  const dispatch = useAppDispatch();
  const [text, setText] = useState("");

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return;

    const trimmedText = text.trim();
    if (!trimmedText) return;
    dispatch(addTodo(trimmedText));
    setText("");
  };

  return (
    <Card className={styles.todoHeader}>
      <input
        type="checkbox"
        id="toggleAll"
        className={styles.todoHeaderToggle}
        onChange={() => dispatch(toggleAll())}
      />
      <input
        className={styles.todoHeaderInput}
        type="text"
        placeholder="I need to do..."
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
      />
    </Card>
  );
}

import { KeyboardEvent, useState } from "react";

import Card from "@/components/commons/Card/Card";
import { Todo } from "@/lib/consts/todo";
import {
  deleteTodo,
  editTodo,
  toggleTodo,
} from "@/lib/features/todos/todosSlice";
import { useAppDispatch } from "@/lib/hooks";

import TextAreaAutoHeight from "./TextAreaAutoHeight";
import styles from "./Todo.module.scss";

export default function TodoItem({ todo }: { todo: Todo }) {
  const dispatch = useAppDispatch();
  const [editing, setEditing] = useState(false);
  const [todoText, setTodoText] = useState(todo.text);

  const handleEdit = () => {
    const trimmedText = todoText.trim();
    setTodoText(trimmedText);
    if (trimmedText) {
      dispatch(editTodo({ id: todo.id, text: trimmedText }));
    } else {
      dispatch(deleteTodo(todo.id));
    }
  };

  const handleBlur = () => {
    handleEdit();
    setEditing(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    const key = event.key;
    if (key === "Enter" && !event.shiftKey) {
      handleEdit();
      setEditing(false);
    } else if (key === "Escape") {
      setTodoText(todo.text);
      setEditing(false);
    }
  };

  return (
    <Card className={styles.todo}>
      {!editing ? (
        <>
          <input
            className={styles.todoToggle}
            id={todo.id}
            type="checkbox"
            checked={todo.checked}
            onChange={() => dispatch(toggleTodo(todo.id))}
          />
          <span
            className={styles.todoLabel}
            onDoubleClick={() => {
              setEditing(true);
            }}
          >
            {todo.text}
          </span>
          <button
            type="button"
            className={styles.todoDelete}
            onClick={() => dispatch(deleteTodo(todo.id))}
          />
        </>
      ) : (
        <TextAreaAutoHeight
          id="textarea"
          value={todoText}
          onChange={(event) => setTodoText(event.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      )}
    </Card>
  );
}

import { ChangeEvent, KeyboardEvent, memo, useCallback, useState } from "react";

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

export default memo(function TodoItem({
  id: todoId,
  text: todoText,
  checked: todoChecked,
}: Todo) {
  const dispatch = useAppDispatch();
  const [editing, setEditing] = useState(false);
  const [todoEditingText, setTodoEditingText] = useState(todoText);

  const handleEdit = useCallback(() => {
    const trimmedText = todoEditingText.trim();
    if (trimmedText) {
      dispatch(editTodo({ id: todoId, text: trimmedText }));
    } else {
      dispatch(deleteTodo(todoId));
    }
  }, [dispatch, todoEditingText, todoId]);

  const handleTextAreaBlur = useCallback(() => {
    handleEdit();
    setEditing(false);
  }, [handleEdit]);

  const handleTextAreaKeyDown = useCallback(
    (event: KeyboardEvent<HTMLTextAreaElement>) => {
      const key = event.key;
      if (key === "Enter" && !event.shiftKey) {
        handleEdit();
        setEditing(false);
      } else if (key === "Escape") {
        setTodoEditingText(todoText);
        setEditing(false);
      }
    },
    [handleEdit, todoText],
  );

  const handleTextAreaChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) =>
      setTodoEditingText(event.target.value),
    [],
  );

  return (
    <li>
      <Card className={styles.todo}>
        {!editing ? (
          <>
            <input
              className={styles.todoToggle}
              id={todoId}
              type="checkbox"
              checked={todoChecked}
              onChange={() => dispatch(toggleTodo(todoId))}
            />
            <span
              className={styles.todoLabel}
              onDoubleClick={() => setEditing(true)}
            >
              {todoText}
            </span>
            <button
              type="button"
              className={styles.todoDelete}
              onClick={() => dispatch(deleteTodo(todoId))}
            />
          </>
        ) : (
          <TextAreaAutoHeight
            id="textarea"
            value={todoEditingText}
            onChange={handleTextAreaChange}
            onBlur={handleTextAreaBlur}
            onKeyDown={handleTextAreaKeyDown}
            autoFocus
          />
        )}
      </Card>
    </li>
  );
});

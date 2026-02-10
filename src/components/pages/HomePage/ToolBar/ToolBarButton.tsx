import clsx from "clsx";

import { clearCompleted } from "@/lib/features/todos/todosSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { selectHasNoCompletedTodos } from "@/lib/selectors";

import styles from "./toolbar.module.scss";

export default function ToolBarButton() {
  const dispatch = useAppDispatch();
  const hasNoCompletedTodos = useAppSelector(selectHasNoCompletedTodos);
  return (
    <button
      className={clsx(styles.toolbarButton, hasNoCompletedTodos && "hidden")}
      type="button"
      onClick={() => {
        dispatch(clearCompleted());
      }}
    >
      Clear completed
    </button>
  );
}

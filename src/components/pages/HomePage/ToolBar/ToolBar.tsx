import clsx from "clsx";

import Card from "@/components/commons/Card/Card";
import { filters } from "@/lib/consts/filters";
import { clearCompleted, switchFilter } from "@/lib/features/todos/todosSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { makePluralCount } from "@/lib/utils";

import Filters from "./Filters";
import styles from "./toolbar.module.scss";

export default function ToolBar() {
  const dispatch = useAppDispatch();

  const activeFilter = useAppSelector((state) => state.todo.filter);
  const todos = useAppSelector((state) => state.todo.todos);
  const completedTodosCount = todos.filter((todo) => todo.checked).length;
  const activeTodosCount = todos.length - completedTodosCount;

  return (
    <Card className={styles.toolbar}>
      <Filters
        filters={filters}
        activeFilter={activeFilter}
        onChange={(id) => dispatch(switchFilter(id))}
      />

      <span className={styles.toolbarCount}>
        {makePluralCount(activeTodosCount)}
      </span>

      <button
        className={clsx(
          styles.toolbarButton,
          completedTodosCount === 0 && "hidden",
        )}
        type="button"
        onClick={() => {
          dispatch(clearCompleted());
        }}
      >
        Clear completed
      </button>
    </Card>
  );
}

import clsx from "clsx";
import { useDispatch } from "react-redux";

import Card from "@/components/commons/Card/Card";
import { clearCompleted } from "@/lib/features/todos/todosSlice";
import { useAppSelector } from "@/lib/hooks";
import {
  selectActiveTodosCount,
  selectHasNoCompletedTodos,
} from "@/lib/selectors";
import { makePluralCount } from "@/lib/utils";

import Filters from "./Filters";
import styles from "./toolbar.module.scss";

export default function ToolBar() {
  const dispatch = useDispatch();
  const activeTodosCount = useAppSelector(selectActiveTodosCount);
  const hasNoCompletedTodos = useAppSelector(selectHasNoCompletedTodos);
  return (
    <Card className={styles.toolbar}>
      <Filters />

      <span className={styles.toolbarCount}>
        {makePluralCount(activeTodosCount)}
      </span>

      <button
        className={clsx(styles.toolbarButton, hasNoCompletedTodos && "hidden")}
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

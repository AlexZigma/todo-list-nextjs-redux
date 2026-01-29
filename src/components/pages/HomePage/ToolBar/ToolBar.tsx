import Card from "@/components/commons/Card/Card";
import { TodoFilterOption } from "@/lib/consts/filters";
import { clearCompleted, switchFilter } from "@/lib/features/todos/todosSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { makePluralCount } from "@/lib/utils";

import Filters from "./Filters";
import styles from "./toolbar.module.scss";

interface ToolBarProps {
  todoCount: number;
  showClearButton: boolean;
  filters: TodoFilterOption[];
}

export default function ToolBar({
  todoCount,
  showClearButton,
  filters,
}: ToolBarProps) {
  const dispatch = useAppDispatch();
  const activeFilter = useAppSelector((state) => state.todo.filter);

  return (
    <Card className={styles.toolbar}>
      <Filters
        filters={filters}
        activeFilter={activeFilter}
        onChange={(id) => dispatch(switchFilter(id))}
      />

      <span className={styles.toolbarCount}>{makePluralCount(todoCount)}</span>

      {showClearButton && (
        <button
          className={styles.toolbarButton}
          type="button"
          onClick={() => {
            dispatch(clearCompleted());
          }}
        >
          Clear completed
        </button>
      )}
    </Card>
  );
}

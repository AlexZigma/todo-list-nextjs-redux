import clsx from "clsx";
import { useCallback } from "react";

import Card from "@/components/commons/Card/Card";
import { filters, TodoFilter } from "@/lib/consts/filters";
import { clearCompleted, switchFilter } from "@/lib/features/todos/todosSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  selectActiveTodosCount,
  selectFilter,
  selectHasNoCompletedTodos,
} from "@/lib/selectors";

import Button from "./Button";
import Filters from "./Filters";
import TodosCounter from "./TodosCounter";
import styles from "./toolbar.module.scss";

export default function ToolBar() {
  const dispatch = useAppDispatch();
  const hasNoCompletedTodos = useAppSelector(selectHasNoCompletedTodos);
  const activeTodosCount = useAppSelector(selectActiveTodosCount);
  const activeFilter = useAppSelector(selectFilter);

  const handleOnButtonClick = useCallback(() => {
    dispatch(clearCompleted());
  }, [dispatch]);

  const handleFilterChange = useCallback(
    (filterId: TodoFilter) => dispatch(switchFilter(filterId)),
    [dispatch],
  );

  return (
    <Card className={styles.toolbar}>
      <Filters
        allFilters={filters}
        activeFilter={activeFilter}
        onChange={handleFilterChange}
      />
      <TodosCounter count={activeTodosCount} />
      <Button
        onClick={handleOnButtonClick}
        className={clsx(hasNoCompletedTodos && "hidden")}
      >
        Clear completed
      </Button>
    </Card>
  );
}

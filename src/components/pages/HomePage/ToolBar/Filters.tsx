import clsx from "clsx";
import { memo } from "react";

import { filters } from "@/lib/consts/filters";
import { switchFilter } from "@/lib/features/todos/todosSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { selectFilter } from "@/lib/selectors";

import styles from "./toolbar.module.scss";

export default memo(function Filters() {
  const dispatch = useAppDispatch();
  const activeFilter = useAppSelector(selectFilter);

  return (
    <ul className={clsx(styles.filter, styles.toolbarFilter)}>
      {filters.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            className={clsx(
              styles.filterButton,
              activeFilter === item.id && styles.filterButtonActive,
            )}
            onClick={() => dispatch(switchFilter(item.id))}
          >
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
});

import clsx from "clsx";
import { memo } from "react";

import { TodoFilter, TodoFilterOption } from "@/lib/consts/filters";

import styles from "./toolbar.module.scss";

interface FilterProps {
  allFilters: TodoFilterOption[];
  activeFilter: TodoFilter;
  onChange: (filterId: TodoFilter) => void;
}

export default memo(function Filters({
  allFilters,
  activeFilter,
  onChange,
}: FilterProps) {
  return (
    <ul className={clsx(styles.filter, styles.toolbarFilter)}>
      {allFilters.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            className={clsx(
              styles.filterButton,
              activeFilter === item.id && styles.filterButtonActive,
            )}
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
});

import clsx from "clsx";

import { TodoFilter, TodoFilterOption } from "@/lib/consts/filters";

import styles from "./toolbar.module.scss";

interface FiltersProps {
  filters: TodoFilterOption[];
  activeFilter: TodoFilter;
  onChange: (id: TodoFilter) => void;
}

export default function Filters({
  filters,
  activeFilter,
  onChange,
}: FiltersProps) {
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
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

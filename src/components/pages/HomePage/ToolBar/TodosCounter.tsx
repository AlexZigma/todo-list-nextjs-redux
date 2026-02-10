import { useAppSelector } from "@/lib/hooks";
import { selectActiveTodosCount } from "@/lib/selectors";
import { makePluralCount } from "@/lib/utils";

import styles from "./toolbar.module.scss";

export default function TodosCounter() {
  const activeTodosCount = useAppSelector(selectActiveTodosCount);

  return (
    <span className={styles.toolbarCount}>
      {makePluralCount(activeTodosCount)}
    </span>
  );
}

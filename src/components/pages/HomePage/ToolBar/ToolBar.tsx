import Card from "@/components/commons/Card/Card";

import Filters from "./Filters";
import TodosCounter from "./TodosCounter";
import styles from "./toolbar.module.scss";
import ToolBarButton from "./ToolBarButton";

export default function ToolBar() {
  return (
    <Card className={styles.toolbar}>
      <Filters />
      <TodosCounter />
      <ToolBarButton />
    </Card>
  );
}

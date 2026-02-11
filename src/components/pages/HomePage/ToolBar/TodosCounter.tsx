import { memo } from "react";

import { makePluralCount } from "@/lib/utils";

import styles from "./toolbar.module.scss";

export default memo(function TodosCounter({ count }: { count: number }) {
  return <span className={styles.toolbarCount}>{makePluralCount(count)}</span>;
});

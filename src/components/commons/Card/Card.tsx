import clsx from "clsx";
import { memo, ReactNode } from "react";

import styles from "./card.module.scss";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default memo(function Card({ children, className }: CardProps) {
  return <div className={clsx(styles.card, className)}>{children}</div>;
});

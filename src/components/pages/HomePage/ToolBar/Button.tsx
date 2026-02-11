import clsx from "clsx";
import React, { memo } from "react";

import styles from "./toolbar.module.scss";

interface ButtonProps {
  className?: string;
  onClick: () => void;
  children: React.ReactNode;
}

export default memo(function Button({
  className,
  onClick,
  children,
}: ButtonProps) {
  return (
    <button
      className={clsx(styles.toolbarButton, className)}
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  );
});

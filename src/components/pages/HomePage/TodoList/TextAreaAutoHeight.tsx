import { memo, TextareaHTMLAttributes, useLayoutEffect, useRef } from "react";

import styles from "./Todo.module.scss";
export default memo(function TextAreaAutoHeight({
  value,
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.style.height = "5px";
    element.style.height = `${element.scrollHeight}px`;
  }, [value]);

  return (
    <textarea ref={ref} className={styles.todoInput} value={value} {...rest} />
  );
});

import styles from "./keycap.module.scss";

export default function Keycap({ children }: { children: React.ReactNode }) {
  return <span className={styles.keycap}>{children}</span>;
}

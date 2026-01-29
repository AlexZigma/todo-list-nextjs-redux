import styles from "./header.module.scss";

export default function Header() {
  return (
    <header>
      <div className="container">
        <h1 className={styles.headerTitle}>todo</h1>
      </div>
    </header>
  );
}

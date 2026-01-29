import Keycap from "../Keycap/Keycap";
import styles from "./footer.module.scss";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <ul className={styles.footerHints}>
          <li>
            <Keycap>Двойной клик</Keycap> для редактирования
          </li>
          <li>
            <Keycap>esc</Keycap> для отмены редактирования
          </li>
          <li>
            <Keycap>enter</Keycap> для сохранения изменений/новой задачи
          </li>
        </ul>
      </div>
    </footer>
  );
}

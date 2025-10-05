import styles from "./footer.module.css";
import { FaReact, FaCss3, FaJs } from "react-icons/fa";
import { SiVite } from "react-icons/si";
export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        ASCII Art Generator &copy; 2023 | Написано с помощью <a href="https://ru.react.js.org/"><FaReact/></a>, <a href="https://developer.mozilla.org/ru/docs/Web/JavaScript"><FaJs/></a>, <a href="https://developer.mozilla.org/ru/docs/Web/CSS/Reference"><FaCss3/></a>, <a href="https://vite-docs.ru/guide/"><SiVite/></a>.
      </p>
    </footer>
  );
};

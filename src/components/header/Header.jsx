import styles from "./header.module.css";
import { ToggleTheme } from "../toggleTheme/ToggleTheme";

export const Header = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>ASCII Art Generator</h1>

      <p className={styles.description}>
        Преобразуйте любое изображение в ASCII искусство с сохранением цветов.
        Настройте параметры для получения желаемого результата.
      </p>
      
      <ToggleTheme/>
    </header>
  );
};

import styles from "./toggleTheme.module.css";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { BsMoon, BsSun } from "react-icons/bs";

export const ToggleTheme = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={()=>toggleTheme()} className={styles.toggle}>
      <span 
        
        className={`${styles.wrapper} ${theme==="light"? styles.active : ""}`}
      >
        <BsSun />
      </span>
      <span 
        className={`${styles.wrapper} ${theme==="dark"? styles.active : ""}`}
      >
        <BsMoon />
      </span>
    </button>
  )
}
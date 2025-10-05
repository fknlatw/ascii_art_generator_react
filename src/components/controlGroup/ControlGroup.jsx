import styles from "./controlGroup.module.css";

export const ControlGroup = ({ children }) => {
  return (
    <div className={styles.controlGroup}>
      { children }
    </div>
  )
}

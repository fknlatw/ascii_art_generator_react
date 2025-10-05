import styles from "./mainContent.module.css";
import { Controls } from "../controls/Controls";
import { Preview } from "../preview/Preview";

export const MainContent = () => {
  return (
    <main className={styles.mainContent}>
      <Controls />
      
      <Preview />
    </main>
  )
}

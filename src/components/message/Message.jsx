import { useContext } from "react"
import { AsciiGeneratorContext } from "../../context/AsciiGeneratorContext"
import styles from "./message.module.css";

export const Message = () => {
  const { message } = useContext(AsciiGeneratorContext);
  return (<>
    {message.message && <div className={styles.message}>
      <p className={styles[message.type]}>{ message.message }</p>
    </div>}
  </>)
}


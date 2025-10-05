import { useContext } from "react";
import { AsciiGeneratorContext } from "../../context/AsciiGeneratorContext";
import styles from "./preview.module.css";

export const Preview = () => {
  const { asciiArt, controls, asciiOutput, message } = useContext(AsciiGeneratorContext);
  
  return (
    <div id="preview" className={styles.preview}>
      <div className={styles.previewTitle}>
        <h3>Предпросмотр ASCII Art</h3>

        <span id="charCount">
          {`${asciiArt.replace(/<[^>]*>/g, "").length} символов`}
        </span>
      </div>

      { 
        asciiArt &&
        <div 
          dangerouslySetInnerHTML={{ __html: asciiArt }} 
          className={styles.previewArea} 
          ref={asciiOutput}
          style={{fontSize: `${controls.charSize}px`}} 
          id="asciiOutput"
        >
        </div>
      }
     
    </div>
  );
};

import { ControlGroup } from "../controlGroup/ControlGroup";
import styles from "./controls.module.css";
import { useContext, useState } from "react"; 
import { AsciiGeneratorContext } from "../../context/AsciiGeneratorContext";

export const Controls = () => {
  const { controls, setControls, handleGenerate, handleCopy, setPreviewImage, preview, saveAsImage, copyButtonRef, saveAsImageButtonRef } = useContext(AsciiGeneratorContext);

  return (
    <div className={styles.controls}>
      <ControlGroup>
        <h3>Загрузка изображения</h3>

        <input type="file" onChange={setPreviewImage} id="imageUpload" accept="image/*" />

        <img
          src={ preview ? preview : null }
          id="imagePreview"
          className={styles.imagePreview}
          alt="Предпросмотр изображения"
        />
      </ControlGroup>

      <ControlGroup>
        <h3>Настройки сетки</h3>

        <label htmlFor="gridWidth">Ширина сетки (символов):</label>

        <input
          type="range"
          id="gridWidth"
          min="10"
          max="400"
          onChange={(e)=>setControls({...controls, gridWidth: e.target.value})}
          value={controls.gridWidth}
        />

        <input
          type="number"
          id="gridWidthValue"
          min="10"
          max="400"
          onChange={(e)=>setControls({...controls, gridWidth: e.target.value})}
          value={controls.gridWidth}
        />

        <label htmlFor="charSize">Размер символов (px):</label>

        <input 
          type="range" 
          id="charSize" 
          min="1" 
          max="20" 
          value={controls.charSize} 
          onChange={(e)=>setControls({...controls, charSize: e.target.value})}
        />

        <input
          type="number"
          id="charSizeValue"
          min="1"
          max="20"
          value={controls.charSize}
          onChange={(e)=>setControls({...controls, charSize: e.target.value})}
        />
      </ControlGroup>

      <ControlGroup>
        <h3>Настройки символов</h3>
        <label htmlFor="charSet">Набор символов:</label>
        <select 
          value={controls.charSet}
          onChange={(e)=>setControls({...controls, charSet: e.target.value})}
          id="charSet"
        >

          <option value="standard">Стандартные: .:-=+*#%@</option>

          <option value="blocks">Блоки: ░▒▓█</option>

          <option value="detailed">Детальные: ·:!7?$W#@</option>

          <option value="simple">Простые: .:</option>

          <option value="custom">Пользовательские</option>

        </select>

        { 
          controls.charSet === "custom" 
          ? (<>
              <div id="customCharsContainer" >
                <label htmlFor="customChars">Пользовательские символы:</label>
                <input 
                  type="text" 
                  id="customChars" 
                  defaultValue={ controls.chars } 
                  onChange={(e)=>setControls({...controls, chars: e.target.value})}
                />
              </div>

              <div className={styles.charPreview} id="charPreview">
                {
                  controls.chars.split("").map((char, index) => (
                    <div key={index} className={styles.charSample}>{char}</div>
                  ))
                }
              </div>
            </>)
          : null
        }
      </ControlGroup>

      <ControlGroup>
        <h3>Цветовые настройки</h3>

        <label htmlFor="colorMode">Режим цвета:</label>

        <select 
          value={controls.colorMode}
          onChange={(e)=>setControls({...controls, colorMode: e.target.value})}
          id="colorMode"
        >

          <option value="color">Цветной</option>

          <option value="grayscale">Оттенки серого</option>

          <option value="monochrome">Монохромный</option>

        </select>

        <label htmlFor="invertColors">Инвертировать цвета:</label>

        <input 
          type="checkbox" 
          value={ controls.invertColors } 
          onChange={(e)=>setControls({...controls, invertColors: e.target.checked})}
          id="invertColors" 
        />
      </ControlGroup>

      <button id="generateBtn" onClick={()=>handleGenerate()}>Сгенерировать ASCII Art</button>

      <button ref={copyButtonRef} id="copyBtn" onClick={()=>handleCopy()}>
        Копировать в буфер обмена
      </button>
      
      <button id="saveBtn" onClick={()=>saveAsImage()}>Сохранить как изображение</button>
    </div>
  );
};

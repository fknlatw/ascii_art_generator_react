import { createContext, useState, useRef } from "react";
import html2canvas from "html2canvas";

export const AsciiGeneratorContext = createContext();

export const AsciiGeneratorProvider = ({ children }) => {
  const [controls, setControls] = useState({
    file: null,
    gridWidth: "80",
    charSize: "8",
    charSet: "standard",
    colorMode: "color",
    chars: ".:-=+*#%@",
    invertColors: false,
  });

  const [message, setMessage] = useState({
    message: "",
    type: "",
  });
  
  const asciiOutput = useRef();
  const copyButtonRef = useRef();

  const [asciiArt, setAsciiArt] = useState("");

  const charSets = {
    standard: " .:-=+*#%@",
    blocks: " ░▒▓█",
    detailed: "·:!7?$W#@",
    simple: " .:",
  };

  const [preview, setPreview] = useState("");

  const showMessage = (message, type) => {
    setMessage({
      message,
      type,
    });
    setTimeout(() => {
      setMessage({
        message: "",
        type: "",
      });
    }, 2000);
  }

  const setPreviewImage = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPreview(URL.createObjectURL(e.target.files[0]));
      const reader = new FileReader();

      reader.onload = function (event) {
        controls.file = event.target.result;
        setControls({ ...controls, file: event.target.result });
      };

      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleGenerate = () => {
    if (!controls.file) {
      showMessage("загрузите изображение", "error");
      return;
    }

    const width = parseInt(controls.gridWidth);
    let chars = "";

    if (controls.charSet === "custom") {
      chars = controls.chars;
    } else {
      chars = charSets[controls.charSet];
    }

    createAsciiArt(
      controls.file,
      width,
      chars,
      controls.colorMode,
      controls.invertColors
    )
      .then((ascii) => {
        setAsciiArt(ascii);
        showMessage("Успешная генерация", "success")
      })
      .catch((error) => {
        showMessage(
          `Ошибка при генерации ${error}`,
          "error"
        );
      });
  };

  const createAsciiArt = async (image, width, chars, colorMode, invert) => {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const img = new Image();

      img.onload = () => {
        const ratio = img.height / img.width;
        const height = Math.floor(width * ratio * 0.5);

        canvas.width = width;
        canvas.height = height;

        ctx.drawImage(img, 0, 0, width, height);

        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;

        let asciiArt = "";

        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const index = (y * width + x) * 4;
            const r = data[index];
            const g = data[index + 1];
            const b = data[index + 2];
            const a = data[index + 3];

            let brightness;
            if (colorMode === "grayscale" || colorMode === "monochrome") {
              brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
              if (invert) brightness = 1 - brightness;
            } else {
              brightness = (r + g + b) / (3 * 255);
              if (invert) brightness = 1 - brightness;
            }

            const charIndex = Math.floor(brightness * (chars.length - 1));
            const char = chars[charIndex];

            if (colorMode === "color") {
              asciiArt += `<span style="color: rgb(${r}, ${g}, ${b})">${char}</span>`;
            } else {
              asciiArt += char;
            }
          }
          asciiArt += "\n";
        }

        resolve(asciiArt);
      };
      img.onerror = reject;
      img.src = image;
    });
  };

  const handleCopy = () => {
    if(!asciiArt){
      showMessage("Сгенерируйте изображение", "error");
      return;
    }
    const text = asciiOutput.current.textContent;
    navigator.clipboard.writeText(text);
    copyButtonRef.current.innerHTML = "Скопировано!";
    showMessage("Скопировано!", "success");
    return setTimeout(()=>{
      copyButtonRef.current.innerHTML = "Копировать в буфер обмена";
    },2000)
  };

  const saveAsImage = async () => {
    if(!asciiArt) {
      showMessage(
        "Сгенерируйте изображение",
        "error"
      );
      return;
    }
    const preview = document.getElementById("preview");
    const element = document.getElementById('asciiOutput');
    preview.style.overflow = "visible";
    element.style.overflow = "visible";
    element.style.borderRadius = "none";
    element.style.fontSize = "20px";
    

    const canvas = await html2canvas(element, {
      backgroundColor: '#212529',
      scale: 2,
    });
    
    const link = document.createElement('a');
    link.download = 'ascii-art.png';
    link.href = canvas.toDataURL();
    link.click();

    element.style.fontSize = `${controls.charSize}px`;
    preview.style.overflow = "hidden";
    element.style.overflow = "auto";
    element.style.borderRadius = "1rem";
  }

  const value = {
    controls,
    setControls,
    createAsciiArt,
    handleGenerate,
    asciiArt,
    asciiOutput,
    handleCopy,
    preview, 
    setPreviewImage,
    saveAsImage,
    message,
    copyButtonRef,
  };
  return (
    <AsciiGeneratorContext.Provider value={value}>
      {children}
    </AsciiGeneratorContext.Provider>
  );
};

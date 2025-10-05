import { createContext, useState, useRef } from "react";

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

  const [asciiArt, setAsciiArt] = useState("");

  const charSets = {
    standard: " .:-=+*#%@",
    blocks: " ░▒▓█",
    detailed: "·:!7?$W#@",
    simple: " .:",
  };
  const [preview, setPreview] = useState("");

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
      setMessage({ type: "error", message: "загрузите изображение" });
      return;
    }

    const width = parseInt(controls.gridWidth);
    const charSize = parseInt(controls.charSize);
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
      })
      .catch((error) => {
        setMessage({
          type: "error",
          message: "Ошибка при генерации",
        });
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
            console.log(chars[charIndex]);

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
    const text = asciiOutput.current.textContent;
    console.log(text);
    navigator.clipboard.writeText(text);
  };

  const value = {
    controls,
    setControls,
    createAsciiArt,
    handleGenerate,
    asciiArt,
    asciiOutput,
    handleCopy,
    preview, 
    setPreviewImage
  };
  return (
    <AsciiGeneratorContext.Provider value={value}>
      {children}
    </AsciiGeneratorContext.Provider>
  );
};

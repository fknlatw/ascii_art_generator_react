import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import "./assets/styles/global.css";
import { AsciiGeneratorProvider } from "./context/AsciiGeneratorContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <AsciiGeneratorProvider>
        <App />
      </AsciiGeneratorProvider>
    </ThemeProvider>
  </StrictMode>,
);


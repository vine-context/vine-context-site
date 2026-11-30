import "@squonkstack/ui/fonts.css";
import "@squonkstack/ui/styles.css";
import "./site.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { VineTheme } from "./theme";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <VineTheme>
      <App />
    </VineTheme>
  </StrictMode>,
);

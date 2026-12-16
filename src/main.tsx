import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// ?cor=pb mostra a variante preto e branco (comparação da proposta)
if (new URLSearchParams(location.search).get("cor") === "pb") document.documentElement.dataset.cor = "pb";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

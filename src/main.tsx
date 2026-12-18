import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// ?cor=pb | volt | azul | vermelho | ouro troca a cor de destaque (comparação da proposta)
const cor = new URLSearchParams(location.search).get("cor");
if (cor && ["pb", "volt", "azul", "vermelho", "ouro"].includes(cor)) document.documentElement.dataset.cor = cor;

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

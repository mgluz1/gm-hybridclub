import { renderToString } from "react-dom/server";
import App from "./App";

// Pré-renderização no build: a primeira tela chega pronta no HTML (FCP/LCP sem esperar o JS).
export function render() {
  return renderToString(<App />);
}

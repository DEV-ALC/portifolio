import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

type ClarityFunction = {
  (...args: unknown[]): void;
  q?: unknown[][];
};

declare global {
  interface Window {
    clarity?: ClarityFunction;
  }
}

function initializeClarity(projectId: string) {
  if (!projectId || window.clarity) return;

  const clarity: ClarityFunction = (...args) => {
    clarity.q ??= [];
    clarity.q.push(args);
  };

  window.clarity = clarity;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${projectId}`;

  const firstScript = document.querySelector("script");
  if (firstScript?.parentNode) {
    firstScript.parentNode.insertBefore(script, firstScript);
  } else {
    document.head.append(script);
  }
}

initializeClarity("vtag7yal81");

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error('Elemento raiz "root" não encontrado.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

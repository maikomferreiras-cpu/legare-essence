import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";

// Tema do site: 'claro' ou 'escuro'. Para comparar, use ?tema=claro ou ?tema=escuro na URL.
const TEMA_PADRAO = "claro";
const temaUrl = new URLSearchParams(window.location.search).get("tema");
document.documentElement.dataset.tema =
  temaUrl === "claro" || temaUrl === "escuro" ? temaUrl : TEMA_PADRAO;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource/poppins/latin-600.css";
import "./index.css";
import App from "./App";

const root = document.getElementById("root")!;
const { prerenderYear } = root.dataset;
const app = (
  <StrictMode>
    <App initialYear={prerenderYear ? Number(prerenderYear) : undefined} />
  </StrictMode>
);

if (prerenderYear) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}

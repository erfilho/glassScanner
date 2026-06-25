import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Scanner } from "./components/Scanner";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div>
      <div className="p-4">
        <Scanner />
      </div>
    </div>
  </StrictMode>,
);

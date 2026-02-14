import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Counter } from "./components/Counter/Counter";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Counter initialCount={0} />
  </StrictMode>,
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./global.scss";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";

async function enableMocking() {
  return;
  if (import.meta.env.PROD) {
    console.log("moke no!");
    return;
  }

  const { worker } = await import("@/shared/api/mocks/browser");
  return worker.start();
}

enableMocking().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
});

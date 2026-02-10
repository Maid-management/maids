import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./global.scss";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { CONFIG } from "../shared/model/config";

async function enableMocking() {
  if (import.meta.env.PROD || !CONFIG.API_MOCKING) {
    return;
  }

  const { worker } = await import("@/shared/api/mocks/browser");
  console.log("Start mocking");
  return worker.start();
}

enableMocking().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
});

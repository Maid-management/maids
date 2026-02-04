import createFetchClient from "openapi-fetch";
import createClient from "openapi-react-query";
import { CONFIG } from "../model/config";
import type { ApiPaths } from "./schema";

export const fetchClient = createFetchClient<ApiPaths>({
  baseUrl: CONFIG.API_BASE_URL,
  credentials: "include",
  headers: {
    accept: "application/json",
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

fetchClient.use({
  async onRequest({ request }) {
    const xsrf = document.cookie
      .split(";")
      .find((c) => c.trim().startsWith("XSRF-TOKEN="));

    if (xsrf) {
      request.headers.set(
        "X-XSRF-TOKEN",
        decodeURIComponent(xsrf.split("=")[1]),
      );
    }
  },
});

export const rqClient = createClient(fetchClient);

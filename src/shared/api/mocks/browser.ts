import { setupWorker } from "msw/browser";
import { taskHandlers } from "./handlers/tasks.ts";

export const worker = setupWorker(...taskHandlers);

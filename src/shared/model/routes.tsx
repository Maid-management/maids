import "react-router-dom";

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  TASKS: "/tasks",
  TASK: "/tasks/:taskId",
  TASK_FAULT: "/tasks/:taskId/fault",
  NOT_FOUND: "/not-found",
} as const;

export type PathParams = {
  [ROUTES.TASK]: {
    taskId: string;
  };
  [ROUTES.TASK_FAULT]: {
    taskId: string;
  };
};

declare module "react-router-dom" {
  interface Register {
    params: PathParams;
  }
}

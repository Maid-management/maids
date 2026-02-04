import "react-router-dom";

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  TASKS: "/tasks",
  TASK: "/tasks/:taskId",
  NOT_FOUND: "/not-found",
} as const;

export type PathParams = {
  [ROUTES.TASK]: {
    taskId: string;
  };
};

declare module "react-router-dom" {
  interface Register {
    params: PathParams;
  }
}

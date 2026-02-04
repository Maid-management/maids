import { ROUTES } from "@/shared/model/routes";
import { createBrowserRouter, Outlet, redirect } from "react-router-dom";
import { Providers } from "./providers";
import { ProtectedRoute } from "./protected-route";
import { Header } from "@/features/header";
import { loginLoader } from "./login-loader";

export const router = createBrowserRouter([
  {
    element: (
      <Providers>
        <Outlet />
      </Providers>
    ),
    children: [
      {
        element: (
          <>
            <Header />
            <main className="container">
              <ProtectedRoute />
            </main>
          </>
        ),
        children: [
          {
            path: ROUTES.TASKS,
            lazy: () => import("@/features/tasks/tasks.page"),
            HydrateFallback: () => null,
          },
          {
            path: ROUTES.TASK,
            lazy: () => import("@/features/task/task.page"),
            HydrateFallback: () => null,
          },
        ],
      },
      {
        path: ROUTES.LOGIN,
        lazy: () => import("@/features/auth/login.page"),
        loader: loginLoader,
        HydrateFallback: () => null,
      },
      {
        path: ROUTES.NOT_FOUND,
        lazy: () => import("@/features/not-found/not-found.page"),
      },
      {
        path: ROUTES.HOME,
        loader: () => redirect(ROUTES.TASKS),
      },
    ],
  },
]);

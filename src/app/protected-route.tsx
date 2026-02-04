import Alert from "@/features/alert";
import { ROUTES } from "@/shared/model/routes";
import useUserSessionStore from "@/shared/store/user-session";
import { Outlet } from "react-router-dom";
import { Navigate } from "react-router-dom";

export function ProtectedRoute() {
  const userSession = useUserSessionStore((state) => state.user);

  if (!userSession) {
    return <Navigate to={ROUTES.LOGIN} />;
  }

  //return <Outlet />;
  return (
    <>
      <Alert />
      <Outlet />
    </>
  );
}

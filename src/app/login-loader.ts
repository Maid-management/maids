import { ROUTES } from "@/shared/model/routes";
import useUserSessionStore from "@/shared/store/user-session";
import { redirect } from "react-router-dom";

export function loginLoader() {
  const userSession = useUserSessionStore.getState().user;

  if (userSession) {
    return redirect(ROUTES.TASKS);
  }

  return null;
}

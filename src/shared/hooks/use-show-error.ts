import useUserSessionStore from "@/shared/store/user-session";
import useAlertStore from "@/shared/store/alert";
import type { ApiSchemas } from "@/shared/api/schema";

export function useShowError() {
  const setUserStore = useUserSessionStore((state) => state.setUser);
  const setAlertStore = useAlertStore((state) => state.setAlert);

  const showError = (error: ApiSchemas["Error"]): void => {
    if (
      typeof error.message !== "undefined" &&
      error.message === "Unauthenticated."
    ) {
      setUserStore(null);
    } else {
      setAlertStore({
        type: "danger",
        message: error.message,
      });
    }
  };

  return { showError };
}

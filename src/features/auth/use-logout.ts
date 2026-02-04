import { fetchClient } from "@/shared/api/instance";
import { ROUTES } from "@/shared/model/routes";
import useUserSessionStore from "@/shared/store/user-session";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function useLogout() {
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();
  const setUserStore = useUserSessionStore((state) => state.setUser);

  const logout = async (): Promise<void> => {
    setIsPending(true);
    try {
      const { error, response } = await fetchClient.POST("/logout");
      if (error && response.status !== 401) {
        throw new Error(`Ошибка HTTP запроса`);
      }

      setUserStore(null);
      navigate(ROUTES.LOGIN);
    } catch (error) {
      console.log("Error", error);
    }
    setIsPending(false);
  };

  return {
    logout,
    isPending,
  };
}

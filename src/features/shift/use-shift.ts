import { fetchClient } from "@/shared/api/instance";
import useUserSessionStore from "@/shared/store/user-session";
import { useState } from "react";
import { rqClient } from "@/shared/api/instance";
import { useQueryClient } from "@tanstack/react-query";

export function useShift() {
  const setUserStore = useUserSessionStore((state) => state.setUser);
  const [isPending, setIsPending] = useState(false);
  const queryClient = useQueryClient();

  const actionShift = async (action: "started" | "ended"): Promise<void> => {
    setIsPending(true);

    try {
      const { data, error } = await fetchClient.POST("/shift/{action}", {
        params: { path: { action: action } },
      });
      if (error) {
        // todo ошбика завершения сессии пользователя
        throw new Error(error.message);
      }

      setUserStore(data);
      queryClient.invalidateQueries(rqClient.queryOptions("get", "/tasks"));
    } catch (error) {
      console.log("Error", error);
    }

    setIsPending(false);
  };

  return {
    actionShift,
    isPending,
  };
}

import { fetchClient } from "@/shared/api/instance";
import type { ApiSchemas } from "@/shared/api/schema";
import { ROUTES } from "@/shared/model/routes";
import useUserSessionStore from "@/shared/store/user-session";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function useLogin() {
  const [errorText, setErrorText] = useState("");
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();
  const setUserStore = useUserSessionStore((state) => state.setUser);

  const login = async (
    credentials: ApiSchemas["LoginRequest"],
  ): Promise<void> => {
    setIsPending(true);
    try {
      const { error } = await fetchClient.GET("/csrf-cookie");
      if (error) {
        throw new Error(`Ошибка HTTP запроса csrf`);
      }

      const response = await fetchClient.POST("/login", {
        body: credentials,
      });
      if (response.error) {
        throw new Error(response.error.message);
      }
      if (!response.data) {
        throw new Error("Нет данных пользователя");
      }

      setUserStore(response.data);
      navigate(ROUTES.TASKS);
    } catch (error) {
      console.log("Error", error);
      setErrorText("Неверный логин или пароль!");
    }
    setIsPending(false);
  };

  return {
    login,
    isPending,
    errorText,
  };
}

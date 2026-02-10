import { useQuery } from "@tanstack/react-query";
import { rqClient } from "@/shared/api/instance";
import { useEffect } from "react";
import { useShowError } from "@/shared/hooks/use-show-error";

export function useTaskQuery(taskId: number) {
  const { showError } = useShowError();

  const { data, isLoading, isError, error } = useQuery(
    rqClient.queryOptions("get", "/tasks/{taskId}", {
      params: { path: { taskId } },
    }),
  );

  useEffect(() => {
    if (isError) {
      showError(error);
    }
  }, [isError, error, showError]);

  return {
    data,
    isLoading,
  };
}

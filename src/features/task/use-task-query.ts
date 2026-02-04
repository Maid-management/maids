import { useQuery } from "@tanstack/react-query";
import { rqClient } from "@/shared/api/instance";
import { useEffect } from "react";
import { useShowError } from "@/shared/hooks/use-show-error";

type useTaskParams = {
  taskId: number;
};

export function useTaskQuery({ taskId }: useTaskParams) {
  const { showError } = useShowError();

  const { data, isLoading, isError, error } = useQuery(
    rqClient.queryOptions("get", "/tasks/{taskId}", {
      params: { path: { taskId: taskId } },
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

import { rqClient } from "@/shared/api/instance";
import { queryClient } from "@/shared/api/query-client";
import { ROUTES } from "@/shared/model/routes";
import { useNavigate } from "react-router-dom";

export function useTaskClose() {
  const navigate = useNavigate();

  const closeTaskMutation = rqClient.useMutation("post", "/tasks/{taskId}", {
    onSuccess: async (data) => {
      queryClient.setQueryData(["get", "/tasks"], data);
      navigate(ROUTES.TASKS);
    },
  });

  return {
    close: (taskId: number) =>
      closeTaskMutation.mutate({ params: { path: { taskId } } }),
    isPending: closeTaskMutation.isPending,
  };
}

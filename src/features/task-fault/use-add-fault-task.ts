import { rqClient } from "@/shared/api/instance";
import type { ApiSchemas } from "@/shared/api/schema";
import { useShowError } from "@/shared/hooks/use-show-error";
import { ROUTES } from "@/shared/model/routes";
import { useEffect } from "react";
import useAlertStore from "@/shared/store/alert";
import { useNavigate, href } from "react-router-dom";

export function useAddFaultTask(taskId: string | undefined) {
  const { showError } = useShowError();
  const setAlertStore = useAlertStore((state) => state.setAlert);

  const navigate = useNavigate();

  const addFaultMutation = rqClient.useMutation(
    "post",
    "/tasks/{taskId}/fault",
    {
      onSuccess: () => {
        navigate(href(ROUTES.TASK, { taskId }));
        setAlertStore({
          type: "success",
          message: "Неисправность отправлена",
        });
      },
    },
  );

  useEffect(() => {
    if (addFaultMutation.isError) {
      showError(addFaultMutation.error);
    }
  }, [addFaultMutation.isError, addFaultMutation.error, showError]);

  return {
    isPending: addFaultMutation.isPending,
    add: (data: ApiSchemas["FaultRequest"]) =>
      addFaultMutation.mutate({
        params: { path: { taskId: Number(taskId) } },
        body: data,
      }),
  };
}

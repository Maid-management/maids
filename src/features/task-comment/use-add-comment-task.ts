import { rqClient } from "@/shared/api/instance";
import { useQueryClient } from "@tanstack/react-query";

export function useAddCommentTask(invalidateOption: object) {
  const queryClient = useQueryClient();

  const addCommentMutation = rqClient.useMutation(
    "post",
    "/tasks/{taskId}/comment",
    {
      onSettled: async () => {
        await queryClient.invalidateQueries(invalidateOption);
        console.log("revalidate");
      },
      onSuccess: (data) => {
        console.log("onSuccess");
        console.log(data);
      },
    },
  );

  const addComment = (taskId: number, message: string) => {
    addCommentMutation.mutateAsync({
      params: { path: { taskId } },
      body: { text: message },
    });
  };

  return {
    isPending: addCommentMutation.isPending,
    add: (taskId: number, message: string) => addComment(taskId, message),
  };
}

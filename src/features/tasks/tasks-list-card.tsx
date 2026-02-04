import type { FC } from "react";
import clsx from "clsx";
import type { ApiSchemas } from "@/shared/api/schema";
import { rqClient } from "@/shared/api/instance";
import { useQueryClient } from "@tanstack/react-query";
import { href, Link } from "react-router-dom";
import { ROUTES } from "@/shared/model/routes";
import { TaskComments } from "@/features/task-comment";
import { useShowError } from "@/shared/hooks/use-show-error";

interface TasksListCardProps {
  task: ApiSchemas["Task"];
}

export const TasksListCard: FC<TasksListCardProps> = ({ task }) => {
  const queryClient = useQueryClient();
  const { showError } = useShowError();

  const takeJobTaskMutation = rqClient.useMutation("patch", "/tasks/{taskId}", {
    onSettled: () => {
      return queryClient.invalidateQueries(
        rqClient.queryOptions("get", "/tasks"),
      );
    },
    onError: (error) => {
      showError(error);
    },
  });

  const actionsTask = () => {
    if (task.status === "appointed" || task.status === "revision") {
      return (
        <button
          disabled={task.disabled}
          className={clsx("button button_width")}
          onClick={() =>
            takeJobTaskMutation.mutate({
              params: { path: { taskId: task.id } },
            })
          }
        >
          Взять в работу
        </button>
      );
    } else {
      return (
        <Link
          to={href(ROUTES.TASK, { taskId: task.id.toString() })}
          className={clsx("button button_width button_success")}
        >
          Завершить
        </Link>
      );
    }
  };

  return (
    <div
      className={clsx("card", task.status === "revision" && "card__warning")}
    >
      <div className="task-data">
        <div className="task-data__title">Номер:</div>
        <div className="task-data__room">{task.room.name}</div>
      </div>
      <div className="task-data">
        <div className="task-data__title">Тип уборки:</div>
        <div>{task.work.name}</div>
      </div>
      <TaskComments
        comments={task.comments}
        taskId={task.id}
        invalidateOption={rqClient.queryOptions("get", "/tasks")}
      />
      <div className="task-action-button">{actionsTask()}</div>
    </div>
  );
};

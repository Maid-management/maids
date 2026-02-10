import type { FC } from "react";
import type { ApiSchemas } from "@/shared/api/schema";
import { Checklist } from "../ui/checlist";
import { href, Link } from "react-router-dom";
import { ROUTES } from "@/shared/model/routes";
import { TaskComments } from "@/features/task-comment";
import { rqClient } from "@/shared/api/instance";

interface TaskLayoutProps {
  task: ApiSchemas["Task"];
}

export const TaskLayout: FC<TaskLayoutProps> = ({ task }) => {
  return (
    <div>
      <Link to={ROUTES.TASKS} className="navigate">
        <span className="icon icon_arrow-left"></span>Наза к списку задач
      </Link>
      <div className="card">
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
          invalidateOption={rqClient.queryOptions("get", "/tasks/{taskId}", {
            params: { path: { taskId: task.id } },
          })}
        />
        <div className="task-data-separator"></div>
        <div className="task-data task-data_last">
          <div className="task-data__title">
            Указать на неисправность номера:
          </div>
          <div>
            <Link
              to={href(ROUTES.TASK_FAULT, { taskId: task.id.toString() })}
              className="button button_small"
            >
              Указать
            </Link>
          </div>
        </div>
      </div>
      {task.checklists && (
        <Checklist checklists={task.checklists} taskId={task.id} />
      )}
    </div>
  );
};

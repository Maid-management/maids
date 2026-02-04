import type { FC } from "react";
import { useTaskClose } from "../use-task-close";
import clsx from "clsx";

interface ActionCloseTaskProps {
  taskId: number;
}
export const ActionCloseTask: FC<ActionCloseTaskProps> = ({ taskId }) => {
  const closeTask = useTaskClose();

  return (
    <div className="task-action-button">
      <button
        className={clsx("button button_width")}
        onClick={() => closeTask.close(taskId)}
        disabled={closeTask.isPending}
      >
        Завершить уборку
      </button>
    </div>
  );
};

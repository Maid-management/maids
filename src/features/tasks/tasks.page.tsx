import type { FC } from "react";
import { useEffect } from "react";
import styles from "@/features/tasks/tasks.module.scss";
import { useQuery } from "@tanstack/react-query";
import { rqClient } from "@/shared/api/instance";
import { TasksListCard } from "./tasks-list-card";
import { Loader } from "../loader";
import { useShowError } from "@/shared/hooks/use-show-error";

const TasksPage: FC = () => {
  const { showError } = useShowError();

  const { data, isError, isPending, error } = useQuery(
    rqClient.queryOptions(
      "get",
      "/tasks",
      {},
      {
        select: (data) => {
          const index = data.findIndex(
            (task) =>
              task.status === "progress" || task.status === "correction",
          );
          return data.map((task) => {
            task.disabled =
              index !== -1 &&
              task.status !== "progress" &&
              task.status !== "correction";
            return task;
          });
        },
      },
    ),
  );

  useEffect(() => {
    if (isError) {
      showError(error);
    }
  }, [isError, error, showError]);

  if (isPending) {
    return <Loader />;
  }

  return (
    <div className={styles.tasks}>
      {data?.map((task) => (
        <TasksListCard task={task} key={task.id} />
      ))}
    </div>
  );
};

export const Component = TasksPage;

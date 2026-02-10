import type { FC } from "react";
import { ROUTES } from "@/shared/model/routes";
import type { PathParams } from "@/shared/model/routes";
import { useParams } from "react-router-dom";
import { useTaskQuery } from "./use-task-query";
import { TaskLayout } from "./ui/task-layout";
import { Loader } from "@/features/loader";

const TaskPage: FC = () => {
  const params = useParams<PathParams[typeof ROUTES.TASK]>();

  const taskId = params.taskId;

  const { data, isLoading } = useTaskQuery(Number(taskId));

  if (isLoading) return <Loader />;

  if (data !== undefined) {
    return <TaskLayout task={data} />;
  }
};

export const Component = TaskPage;

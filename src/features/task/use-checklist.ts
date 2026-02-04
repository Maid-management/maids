import { useState } from "react";

export function useChecklist() {
  const [checkTask, setCheckTask] = useState<Array<number>>([]);

  const isCheck = (id: number) =>
    checkTask.findIndex((item) => item === id) !== -1;

  const setChecklistItem = (id: number) => {
    setCheckTask((prev) => [...prev, id]);
  };

  const isAllChecklist = (count: number): boolean => {
    return checkTask.length === count;
  };

  return {
    isAllChecklist,
    isCheck,
    setChecklistItem,
  };
}

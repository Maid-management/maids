import styles from "@/features/task/task.module.scss";
import type { ApiSchemas } from "@/shared/api/schema";
import type { FC } from "react";
import { ChecklistItem } from "./checlist-item";
import { useChecklist } from "../use-checklist";
import { ActionCloseTask } from "./action-close-task";

interface ChecklistProps {
  checklists: ApiSchemas["ChecklistItem"][];
  taskId: number;
}

export const Checklist: FC<ChecklistProps> = ({ checklists, taskId }) => {
  const checklistState = useChecklist();

  if (checklistState.isAllChecklist(checklists.length)) {
    return <ActionCloseTask taskId={taskId} />;
  }

  return (
    <div className={styles["check-list"]}>
      {checklists.filter((item) => {
        return item.category === "clean" && !checklistState.isCheck(item.id);
      }).length !== 0 && (
        <>
          <h4 className={styles.category}>Чистота номера</h4>
          {checklists
            .filter((item) => item.category === "clean")
            .map((item) => {
              if (!checklistState.isCheck(item.id)) {
                return (
                  <ChecklistItem
                    checkItem={item}
                    key={item.id}
                    onCheck={(id) => checklistState.setChecklistItem(id)}
                  />
                );
              }
            })}
        </>
      )}
      {checklists.filter((item) => {
        return item.category === "bathroom" && !checklistState.isCheck(item.id);
      }).length !== 0 && (
        <>
          <h4 className={styles.category}>Чистота душевой</h4>
          {checklists
            .filter((item) => item.category === "bathroom")
            .map((item) => {
              if (!checklistState.isCheck(item.id)) {
                return (
                  <ChecklistItem
                    checkItem={item}
                    key={item.id}
                    onCheck={(id) => checklistState.setChecklistItem(id)}
                  />
                );
              }
            })}
        </>
      )}
      {checklists.filter((item) => {
        return item.category === "equip" && !checklistState.isCheck(item.id);
      }).length !== 0 && (
        <>
          <h4 className={styles.category}>Оснашение номера</h4>
          {checklists
            .filter((item) => item.category === "equip")
            .map((item) => {
              if (!checklistState.isCheck(item.id)) {
                return (
                  <ChecklistItem
                    checkItem={item}
                    key={item.id}
                    onCheck={(id) => checklistState.setChecklistItem(id)}
                  />
                );
              }
            })}
        </>
      )}
    </div>
  );
};

import clsx from "clsx";
import styles from "@/features/task/task.module.scss";
import type { ApiSchemas } from "@/shared/api/schema";
import type { FC } from "react";

interface ChecklistItemProps {
  checkItem: ApiSchemas["ChecklistItem"];
  onCheck: (id: number) => void;
}

export const ChecklistItem: FC<ChecklistItemProps> = ({
  checkItem,
  onCheck,
}) => {
  return (
    <div className={clsx("card", styles.check)}>
      <div className={styles.title}>{checkItem.name}</div>
      <button
        className={clsx("button button_small button_success", styles.accept)}
        onClick={() => onCheck(checkItem.id)}
      >
        Отметить
        <span className="icon icon_accept"></span>
      </button>
    </div>
  );
};

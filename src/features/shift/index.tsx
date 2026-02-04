import type { FC } from "react";
import type { ApiSchemas } from "@/shared/api/schema";
import clsx from "clsx";
import { useShift } from "./use-shift";

interface ShiftActionsProps {
  user: ApiSchemas["User"] | null;
}

export const ShiftActions: FC<ShiftActionsProps> = ({ user }) => {
  const { actionShift, isPending } = useShift();

  if (user === null) {
    return;
  }
  if (user.onShift) {
    return (
      <button
        className={clsx("button")}
        disabled={isPending}
        onClick={() => actionShift("ended")}
      >
        Завершить смену
      </button>
    );
  }
  return (
    <button
      className={clsx("button")}
      disabled={isPending}
      onClick={() => actionShift("started")}
    >
      Начать смену
    </button>
  );
};

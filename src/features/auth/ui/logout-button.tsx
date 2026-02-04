import clsx from "clsx";
import type { FC } from "react";
import { useLogout } from "../use-logout";
import styles from "../auth.module.scss";

export const LogoutButton: FC = () => {
  const { logout, isPending } = useLogout();

  return (
    <button
      type="submit"
      className={clsx(
        "unset-default-button",
        styles.logout,
        isPending && "button_desabled",
      )}
      onClick={() => logout()}
      disabled={isPending}
    >
      <span className={clsx("icon icon_exit")}></span>
    </button>
  );
};

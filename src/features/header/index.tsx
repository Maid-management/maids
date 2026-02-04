import type { FC } from "react";
import styles from "@/features/header/layout.module.scss";
import clsx from "clsx";
import useUserSessionStore from "@/shared/store/user-session";
import { LogoutButton } from "@/features/auth/index";
import { ShiftActions } from "@/features/shift";

export const Header: FC = () => {
  const userSession = useUserSessionStore((state) => state.user);

  return (
    <header>
      <div className={clsx("container", styles.header)}>
        <div className={styles.name}>{userSession?.name}</div>
        <div className={styles.actions}>
          <ShiftActions user={userSession} />
          <LogoutButton />
        </div>
      </div>
    </header>
  );
};

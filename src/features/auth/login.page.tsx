import type { FC } from "react";
import styles from "./auth.module.scss";
import { LoginForm } from "./loginForm";

const LoginPage: FC = () => {
  return (
    <div className={styles.overlay}>
      <div className={styles.wrapper}>
        <h2 className={styles.header}>Войдите в систему</h2>
        <LoginForm />
      </div>
    </div>
  );
};

export const Component = LoginPage;

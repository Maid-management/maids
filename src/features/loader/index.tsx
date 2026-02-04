import styles from "./loader.module.scss";
import type { FC } from "react";

export const Loader: FC = () => {
  return (
    <div className={styles["loader-wrapper"]}>
      <div className={styles.loader}></div>
    </div>
  );
};

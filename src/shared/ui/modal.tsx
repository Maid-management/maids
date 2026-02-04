import type { FC } from "react";
import styles from "./modal.module.scss";

interface ModalProps {
  title: string;
  onClose: () => void;
  children?: React.ReactNode;
}

export const Modal: FC<ModalProps> = ({ title, onClose, children }) => {
  return (
    <div className={styles.modal}>
      <div className={styles["modal__overlay"]}></div>
      <div className={styles["modal__content"]}>
        <div className={styles["modal__header"]}>
          <div className={styles["modal__title"]}>{title}</div>
          <button className="unset-default-button" onClick={onClose}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
            >
              <path d="M14.53 4.53l-1.06-1.06L9 7.94 4.53 3.47 3.47 4.53 7.94 9l-4.47 4.47 1.06 1.06L9 10.06l4.47 4.47 1.06-1.06L10.06 9z"></path>
            </svg>
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};

import { useRef } from "react";
import clsx from "clsx";
import { CSSTransition } from "react-transition-group";
import useAlertStore from "@/shared/store/alert";
import { useEffect } from "react";

export default function Alert() {
  const nodeRef = useRef(null);
  const alert = useAlertStore((state) => state.alert);
  const setAlertStore = useAlertStore((state) => state.setAlert);

  useEffect(() => {
    if (alert !== null) {
      setTimeout(() => {
        setAlertStore(null);
      }, 3000);
    }
  }, [alert, setAlertStore]);

  return (
    <CSSTransition
      nodeRef={nodeRef}
      in={alert !== null}
      timeout={200}
      classNames="alert"
      unmountOnExit
    >
      <div ref={nodeRef} className="alert">
        <h3
          className={clsx(
            alert?.type === "success" ? "alert__success" : "alert__error",
          )}
        >
          {alert?.type === "success" ? "Успешно!" : "Ошибка!"}
        </h3>
        <p className="alert__message">{alert?.message}</p>
      </div>
    </CSSTransition>
  );
}

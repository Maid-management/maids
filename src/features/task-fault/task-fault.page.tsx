import type { FC } from "react";
import styles from "./fault.module.scss";
import { ROUTES } from "@/shared/model/routes";
import type { PathParams } from "@/shared/model/routes";
import { href, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { Loader } from "../loader";
import clsx from "clsx";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useDefectQuery } from "./use-defect-query";
import { useAddFaultTask } from "./use-add-fault-task";
import type { ApiSchemas } from "@/shared/api/schema";

const TaskFault: FC = () => {
  const params = useParams<PathParams[typeof ROUTES.TASK]>();
  const taskId = params.taskId;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApiSchemas["FaultRequest"]>({
    defaultValues: {
      defects: [],
      text: "",
    },
  });

  const addFault = useAddFaultTask(taskId);

  const onSubmit: SubmitHandler<ApiSchemas["FaultRequest"]> = (data) => {
    addFault.add(data);
    reset();
  };

  const { data, isLoading } = useDefectQuery();
  if (isLoading) return <Loader />;

  return (
    <div>
      <Link to={href(ROUTES.TASK, { taskId: taskId })} className="navigate">
        <span className="icon icon_arrow-left"></span>Наза к задаче
      </Link>
      <div className="card">
        <div className="task-data">
          <div className="task-data__title">
            Отметьте все неисправности в номере:
          </div>
        </div>
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          {data?.map((defect) => (
            <div className={clsx("form-item", styles.defect)} key={defect.id}>
              <input
                type="checkbox"
                id={"elem-" + defect.id}
                {...register(`defects`)}
                value={defect.id}
              />
              <label
                className="form-item__label-checkbox"
                htmlFor={"elem-" + defect.id}
              >
                {defect.name}
              </label>
            </div>
          ))}
          <div className={clsx("form-item", errors.text && "form-item_error")}>
            <label className="form-item__label" htmlFor="text">
              Другая неисправность, опишите ее здесь
            </label>
            <textarea
              id="text"
              className="base-input"
              {...register("text", { required: true })}
            ></textarea>
            {errors.text && (
              <small className="form-item__error">
                обязательно для заполнения
              </small>
            )}
          </div>
          <button
            type="submit"
            className={clsx("button", "form-item__submit")}
            disabled={addFault.isPending}
          >
            Отправить
          </button>
        </form>
      </div>
    </div>
  );
};

export const Component = TaskFault;

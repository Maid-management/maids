import type { ApiSchemas } from "@/shared/api/schema";
import type { FC } from "react";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Modal } from "@/shared/ui/modal";
import styles from "./comments.module.scss";
import clsx from "clsx";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { useAddCommentTask } from "./use-add-comment-task";
import useUserSessionStore from "@/shared/store/user-session";

interface TaskCommentsProps {
  comments: ApiSchemas["CommentItem"][];
  taskId: number;
  invalidateOption: object;
}

type Inputs = {
  text: string;
};

export const TaskComments: FC<TaskCommentsProps> = ({
  comments,
  taskId,
  invalidateOption,
}) => {
  const userSession = useUserSessionStore((state) => state.user);

  const [showModal, setShowModal] = useState(false);

  const handleTuggleModal = (isShow: boolean) => {
    document.body.style.overflow = isShow ? "hidden" : "";
    setShowModal(isShow);
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Inputs>();

  const addComment = useAddCommentTask(invalidateOption);

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    addComment.add(taskId, data.text);
    reset();
  };

  return (
    <div className="task-data">
      <div className="task-data__title">Комментарии:</div>
      <button
        className="unset-default-button task-data__comments"
        onClick={() => handleTuggleModal(true)}
      >
        <span className="icon icon_comment"></span>
        {comments.length !== 0 && (
          <span className="task-data__comment-count">{comments.length}</span>
        )}
      </button>
      {showModal &&
        createPortal(
          <Modal title="Комментарии" onClose={() => handleTuggleModal(false)}>
            {comments.map((comment) => (
              <div
                className={clsx(
                  styles["comment"],
                  comment.user_id === userSession?.id && styles["comment_own"],
                )}
                key={comment.id}
              >
                <div className={styles["comment__item"]}>{comment.text}</div>
              </div>
            ))}
            <form onSubmit={handleSubmit(onSubmit)}>
              <div
                className={clsx("form-item", errors.text && "form-item_error")}
              >
                <label className="form-item__label" htmlFor="text">
                  Ваш комментарий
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
                disabled={addComment.isPending}
              >
                Отправить
              </button>
            </form>
          </Modal>,
          document.body,
        )}
    </div>
  );
};

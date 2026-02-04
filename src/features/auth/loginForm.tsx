import type { FC } from "react";
import clsx from "clsx";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { useLogin } from "./use-login";
import type { ApiSchemas } from "@/shared/api/schema";

export const LoginForm: FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ApiSchemas["LoginRequest"]>();

  const { login, isPending, errorText } = useLogin();

  const onSubmit: SubmitHandler<ApiSchemas["LoginRequest"]> = async (data) => {
    await login(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className={clsx("form-item", errors.phone && "form-item_error")}>
        <label className="form-item__label" htmlFor="phone">
          Телефон <span className="required">*</span>
        </label>
        <input
          type="text"
          className="base-input"
          id="phone"
          {...register("phone", {
            required: true,
            pattern:
              /^(?:8(?:(?:21|22|23|24|51|52|53|54|55)|(?:15\d\d))?|\+?7)?(?:(?:3[04589]|4[012789]|8[^89\D]|9\d)\d)?\d{7}$/,
          })}
        />
        {errors.phone?.type === "pattern" && (
          <small className="form-item__error">Не корректный телефон</small>
        )}
        {errors.phone?.type === "required" && (
          <small className="form-item__error">обязательно для заполнения</small>
        )}
      </div>
      <div className={clsx("form-item", errors.password && "form-item_error")}>
        <label className="form-item__label" htmlFor="password">
          Пароль <span className="required">*</span>
        </label>
        <input
          type="password"
          className="base-input"
          id="password"
          {...register("password", { required: true })}
        />
        {errors.password && (
          <small className="form-item__error">обязательно для заполнения</small>
        )}
        {errorText.length > 0 && (
          <small className="form-item__error">{errorText}</small>
        )}
      </div>
      <button
        type="submit"
        className={clsx("button", "form-item__submit")}
        disabled={isPending}
      >
        Войти
      </button>
    </form>
  );
};

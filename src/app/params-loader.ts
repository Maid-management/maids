import { ROUTES } from "@/shared/model/routes";
import { redirect } from "react-router-dom";

export function paramsLoader(paramNumber: string | undefined) {
  if (!Number.isInteger(Number(paramNumber))) {
    return redirect(ROUTES.NOT_FOUND);
  }

  return null;
}

import { useQuery } from "@tanstack/react-query";
import { rqClient } from "@/shared/api/instance";
import { useEffect } from "react";
import { useShowError } from "@/shared/hooks/use-show-error";

export function useDefectQuery() {
  const { showError } = useShowError();

  const { data, isError, isLoading, error } = useQuery(
    rqClient.queryOptions("get", "/defects"),
  );

  useEffect(() => {
    if (isError) {
      showError(error);
    }
  }, [isError, error, showError]);

  return {
    data,
    isLoading,
  };
}

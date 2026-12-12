import { UnexpectedError } from "@/models/error-model";
import { UserInfo } from "@/models/user-model";
import { useFetch, UseFetchOptions } from "@/resources/_hooks/useFetch";

export function useSessionUserInfo(
  options?: Pick<UseFetchOptions<UserInfo>, "throwOnError">,
) {
  return useFetch<UserInfo>({
    url: "/session/user-info",
    staleTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: "always",
    throwOnError: (error, query) => {
      return !(error instanceof UnexpectedError) || !query.state.data;
    },
    ...options,
  });
}

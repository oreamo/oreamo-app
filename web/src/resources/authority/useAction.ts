import { Action } from "@/models/authority-model";
import { useFetch } from "@/resources/_hooks/useFetch";

interface UseActionOptions {
  actionCode?: string;
}

export function useAction({ actionCode }: UseActionOptions) {
  return useFetch<Action>({
    url: `/actions/${actionCode}`,
    enabled: !!actionCode,
  });
}

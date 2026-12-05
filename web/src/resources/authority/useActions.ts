import { Action, ActionSearch } from "@/models/authority-model";
import { PageInfo, Pagination } from "@/models/common-model";
import { useFetch } from "@/resources/_hooks/useFetch";

interface UseActionsOptions {
  actionSearchValue: ActionSearch;
  actionPagination: Pagination;
  enabled?: boolean;
}

export function useActions({
  actionSearchValue,
  actionPagination,
  enabled = true,
}: UseActionsOptions) {
  return useFetch<PageInfo<Action>>({
    url: "/actions",
    params: {
      ...actionSearchValue,
      ...actionPagination,
    },
    enabled,
  });
}

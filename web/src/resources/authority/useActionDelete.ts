import { ActionDelete } from "@/models/authority-model";
import { useAction } from "@/resources/_hooks/useAction";

interface UseActionDeleteOptions {
  actionCode?: string;
}

export function useActionDelete({ actionCode }: UseActionDeleteOptions) {
  return useAction<ActionDelete, boolean>({
    url: `/actions/${actionCode}`,
    method: "delete",
    invalidateUrls: ["/actions", "/roles"],
  });
}

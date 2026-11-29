import { ActionUpdate } from "@/models/authority-model";
import { useAction } from "@/resources/_hooks/useAction";

interface UseActionUpdateOptions {
  actionCode?: string;
}

export function useActionUpdate({ actionCode }: UseActionUpdateOptions) {
  return useAction<ActionUpdate, void>({
    url: `/actions/${actionCode}`,
    method: "put",
    invalidateUrls: ["/actions"],
  });
}

import { ActionOperate } from "@/models/authority-model";
import { useAction } from "@/resources/_hooks/useAction";

export function useActionOperation() {
  return useAction<ActionOperate, boolean>({
    url: "/actions/operation",
    invalidateUrls: ["/actions", "/roles"],
  });
}

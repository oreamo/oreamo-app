import { LLMConfig } from "@/models/llm-config-model";
import { useAction } from "@/resources/_hooks/useAction";

interface UseLLMConfigRestoreOptions {
  llmKey: string;
}

export function useLLMConfigRestore({ llmKey }: UseLLMConfigRestoreOptions) {
  return useAction<void, LLMConfig>({
    url: `/llm-configs/${llmKey}/restore`,
    method: "put",
    invalidateUrls: ["/llm-configs"],
  });
}

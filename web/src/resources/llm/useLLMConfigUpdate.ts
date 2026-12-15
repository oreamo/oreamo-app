import { LLMConfig, LLMConfigUpdate } from "@/models/llm-config-model";
import { useAction } from "@/resources/_hooks/useAction";

interface UseLLMConfigUpdateOptions {
  llmKey: string;
}

export function useLLMConfigUpdate({ llmKey }: UseLLMConfigUpdateOptions) {
  return useAction<LLMConfigUpdate, LLMConfig>({
    url: `/llm-configs/${llmKey}`,
    method: "put",
    invalidateUrls: ["/llm-configs"],
  });
}

import { LLMConfig } from "@/models/llm-config-model";
import { useAction } from "@/resources/_hooks/useAction";

interface UseLLMConfigDefaultUpdateOptions {
  llmKey: string;
}

export function useLLMConfigDefaultUpdate({
  llmKey,
}: UseLLMConfigDefaultUpdateOptions) {
  return useAction<void, LLMConfig>({
    url: `/llm-configs/${llmKey}/default`,
    method: "put",
    invalidateUrls: ["/llm-configs"],
  });
}

import { LLM } from "@/models/llm-model";
import { useAction } from "@/resources/_hooks/useAction";

interface UseLLMDefaultUpdateOptions {
  llmKey: string;
}

export function useLLMDefaultUpdate({ llmKey }: UseLLMDefaultUpdateOptions) {
  return useAction<void, LLM>({
    url: `/llms/${llmKey}/default`,
    method: "put",
    invalidateUrls: ["/llms"],
  });
}

import { LLM, LLMUpdate } from "@/models/llm-model";
import { useAction } from "@/resources/_hooks/useAction";

interface UseLLMUpdateOptions {
  llmKey: string;
}

export function useLLMUpdate({ llmKey }: UseLLMUpdateOptions) {
  return useAction<LLMUpdate, LLM>({
    url: `/llms/${llmKey}`,
    method: "put",
    invalidateUrls: ["/llms"],
  });
}

import { useAction } from "@/resources/_hooks/useAction";

interface UseLLMConfigDeleteOptions {
  llmKey?: string;
}

export function useLLMConfigDelete({ llmKey }: UseLLMConfigDeleteOptions) {
  return useAction<void, boolean>({
    url: `/llm-configs/${llmKey}`,
    method: "delete",
    invalidateUrls: ["/llm-configs"],
  });
}

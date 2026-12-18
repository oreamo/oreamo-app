import { LLMConfig } from "@/models/llm-config-model";
import { useAction } from "@/resources/_hooks/useAction";

interface UseLLMConfigArchiveOptions {
  llmKey: string;
}

export function useLLMConfigArchive({ llmKey }: UseLLMConfigArchiveOptions) {
  return useAction<void, LLMConfig>({
    url: `/llm-configs/${llmKey}/archive`,
    method: "put",
    invalidateUrls: ["/llm-configs"],
  });
}

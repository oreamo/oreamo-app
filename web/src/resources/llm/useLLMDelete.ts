import { useAction } from "@/resources/_hooks/useAction";

interface UseLLMDeleteOptions {
  llmKey: string;
}

export function useLLMDelete({ llmKey }: UseLLMDeleteOptions) {
  return useAction<void, boolean>({
    url: `/llms/${llmKey}`,
    method: "delete",
    invalidateUrls: ["/llms"],
  });
}

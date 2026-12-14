import { useAction } from "@/resources/_hooks/useAction";

interface UseLLMTestOptions {
  llmKey: string;
}

export function useLLMTest({ llmKey }: UseLLMTestOptions) {
  return useAction<void, boolean>({
    url: `/llms/${llmKey}/test`,
    method: "post",
  });
}

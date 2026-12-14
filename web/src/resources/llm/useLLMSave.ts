import { LLM, LLMSave } from "@/models/llm-model";
import { useAction } from "@/resources/_hooks/useAction";

export function useLLMSave() {
  return useAction<LLMSave, LLM>({
    url: "/llms",
  });
}

import { LLMConfig, LLMConfigSave } from "@/models/llm-model";
import { useAction } from "@/resources/_hooks/useAction";

export function useLLMConfigSave() {
  return useAction<LLMConfigSave, LLMConfig>({
    url: "/llm-configs",
  });
}

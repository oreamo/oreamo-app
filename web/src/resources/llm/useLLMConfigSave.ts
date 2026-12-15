import { LLMConfig, LLMConfigSave } from "@/models/llm-config-model";
import { useAction } from "@/resources/_hooks/useAction";

export function useLLMConfigSave() {
  return useAction<LLMConfigSave, LLMConfig>({
    url: "/llm-configs",
  });
}

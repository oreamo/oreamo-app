import { LLMConfig } from "@/models/llm-model";
import { useFetch } from "@/resources/_hooks/useFetch";

export function useLLMConfigs() {
  return useFetch<LLMConfig[]>({
    url: "/llm-configs",
  });
}

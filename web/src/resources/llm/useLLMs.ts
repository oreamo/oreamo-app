import { LLM } from "@/models/llm-model";
import { useFetch } from "@/resources/_hooks/useFetch";

export function useLLMs() {
  return useFetch<LLM[]>({
    url: "/llms",
  });
}

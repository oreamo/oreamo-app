package com.oreamo.llm.model;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LLMConfigSearch {

    @Schema(description = "LLM Key")
    private String llmKey;

    @Schema(description = "LLM Type")
    private String llmType;

    public static LLMConfigSearch ofLLMKey(String llmKey) {
        return LLMConfigSearch.builder().llmKey(llmKey).build();
    }

    public static LLMConfigSearch ofLLMType(String llmType) {
        return LLMConfigSearch.builder().llmType(llmType).build();
    }
}

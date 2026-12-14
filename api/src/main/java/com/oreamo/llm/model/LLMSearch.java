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
public class LLMSearch {

    @Schema(description = "LLM Key")
    private String llmKey;

    @Schema(description = "LLM Type")
    private String llmType;

    public static LLMSearch ofLLMKey(String llmKey) {
        return LLMSearch.builder().llmKey(llmKey).build();
    }

    public static LLMSearch ofLLMType(String llmType) {
        return LLMSearch.builder().llmType(llmType).build();
    }
}

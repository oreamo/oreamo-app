package com.oreamo.llm.model;

import com.oreamo.common.model.OperationAuthor;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class LLMConfigDefaultUpdate extends OperationAuthor {

    @Schema(description = "LLM Key")
    private String llmKey;

    @Schema(description = "Whether the model is the default of its type", hidden = true)
    private Boolean isDefault;
}

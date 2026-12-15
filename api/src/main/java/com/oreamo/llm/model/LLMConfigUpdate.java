package com.oreamo.llm.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import com.oreamo.common.constant.TranslationKey;
import com.oreamo.common.enums.DataStatus;
import com.oreamo.common.model.OperationAuthor;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class LLMConfigUpdate extends OperationAuthor {

    @Schema(description = "LLM Key")
    @NotBlank(message = TranslationKey.LLM.Label.LLM_KEY)
    private String llmKey;

    @Schema(description = "LLM Provider")
    @NotBlank(message = TranslationKey.LLM.Label.LLM_PROVIDER)
    @Pattern(regexp = "NVIDIA", message = TranslationKey.LLM.Label.LLM_PROVIDER)
    private String llmProvider;

    @Schema(description = "LLM Model")
    @NotBlank(message = TranslationKey.LLM.Label.LLM_MODEL)
    @Size(max = 200, message = TranslationKey.LLM.Label.LLM_MODEL)
    private String llmModel;

    @Schema(description = "LLM API Key, empty to keep the registered one")
    @Size(max = 200, message = TranslationKey.LLM.Label.LLM_API_KEY)
    private String llmApiKey;

    @Schema(description = "Data Status", example = "ENABLED")
    @NotBlank(message = TranslationKey.Common.Label.DATA_STATUS)
    @Pattern(regexp = "ENABLED|DISABLED", message = TranslationKey.Common.Label.DATA_STATUS)
    private String dataStatus;

    public boolean isEnabled() {
        return DataStatus.ofValue(dataStatus).isEnabled();
    }
}

package com.oreamo.llm.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.oreamo.common.constant.TranslationKey;
import com.oreamo.common.enums.DataStatus;
import com.oreamo.common.model.OperationAuthor;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.Builder;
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

    @JsonIgnore
    private String dataStatus;

    @JsonIgnore
    private Boolean isDefault;

    @Builder
    private LLMConfigUpdate(String llmKey, String dataStatus, Boolean isDefault, String author) {
        this.llmKey = llmKey;
        this.dataStatus = dataStatus;
        this.isDefault = isDefault;
        setAuthor(author);
    }

    public boolean hasDataStatus() {
        return dataStatus != null;
    }

    public static LLMConfigUpdate ofDefault(String llmKey, boolean isDefault, String author) {
        LLMConfigUpdate llmConfigUpdate = new LLMConfigUpdate();
        llmConfigUpdate.setLlmKey(llmKey);
        llmConfigUpdate.setIsDefault(isDefault);
        llmConfigUpdate.setAuthor(author);
        return llmConfigUpdate;
    }

    public static LLMConfigUpdate ofArchive(LLMConfigArchive llmConfigArchive) {
        return LLMConfigUpdate.builder()
                .llmKey(llmConfigArchive.getLlmKey())
                .dataStatus(DataStatus.DISABLED.getValue())
                .author(llmConfigArchive.getAuthor())
                .build();
    }

    public static LLMConfigUpdate ofRestore(LLMConfigRestore llmConfigRestore) {
        return LLMConfigUpdate.builder()
                .llmKey(llmConfigRestore.getLlmKey())
                .dataStatus(DataStatus.ENABLED.getValue())
                .author(llmConfigRestore.getAuthor())
                .build();
    }
}

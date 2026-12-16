package com.oreamo.llm;

import java.util.List;

import com.oreamo.common.cipher.SecretCipher;
import com.oreamo.common.constant.TranslationKey;
import com.oreamo.common.exception.RestException;
import com.oreamo.llm.model.LLMConfigDefaultUpdate;
import com.oreamo.llm.model.LLMConfigInfo;
import com.oreamo.llm.model.LLMConfigSave;
import com.oreamo.llm.model.LLMConfigSearch;
import com.oreamo.llm.model.LLMConfigUpdate;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class LLMConfigService {

    private final LLMConfigRepository llmConfigRepository;

    private final LLMConfigClient llmConfigClient;

    private final SecretCipher secretCipher;

    @Transactional(readOnly = true)
    public List<LLMConfigInfo> getLLMConfigs() {
        return llmConfigRepository.selectLLMConfigs(new LLMConfigSearch());
    }

    @Transactional(readOnly = true)
    public LLMConfigInfo getLLMConfig(LLMConfigSearch llmConfigSearch) {
        return llmConfigRepository
                .selectLLMConfig(llmConfigSearch)
                .orElseThrow(() -> new RestException(
                        TranslationKey.Common.Message.NOT_FOUND_FAILURE, TranslationKey.LLM.Label.LLM_MODEL));
    }

    @Transactional
    public LLMConfigInfo saveLLMConfig(LLMConfigSave llmConfigSave) {
        validateLLMKeyUnique(llmConfigSave.getLlmKey());
        llmConfigSave.setLlmModel(llmConfigSave.getLlmModel().strip());
        llmConfigSave.setLlmApiKey(
                secretCipher.encrypt(llmConfigSave.getLlmApiKey().strip()));

        int createdCount = llmConfigRepository.insertLLMConfig(llmConfigSave);
        if (createdCount == 0) {
            throw new RestException(TranslationKey.Common.Message.CREATE_FAILURE);
        }

        return getLLMConfig(LLMConfigSearch.ofLLMKey(llmConfigSave.getLlmKey()));
    }

    @Transactional
    public LLMConfigInfo updateLLMConfig(LLMConfigUpdate llmConfigUpdate) {
        LLMConfigSearch llmConfigSearch = LLMConfigSearch.ofLLMKey(llmConfigUpdate.getLlmKey());
        LLMConfigInfo llmConfigInfo = getLLMConfig(llmConfigSearch);
        if (llmConfigInfo.getIsDefault() && !llmConfigUpdate.isEnabled()) {
            throw new RestException(TranslationKey.LLM.Message.LLM_DEFAULT_DISABLE_FAILURE);
        }

        llmConfigUpdate.setLlmModel(llmConfigUpdate.getLlmModel().strip());
        llmConfigUpdate.setLlmApiKey(
                StringUtils.hasText(llmConfigUpdate.getLlmApiKey())
                        ? secretCipher.encrypt(llmConfigUpdate.getLlmApiKey().strip())
                        : null);

        int updatedCount = llmConfigRepository.updateLLMConfig(llmConfigUpdate);
        if (updatedCount == 0) {
            throw new RestException(TranslationKey.Common.Message.UPDATE_FAILURE);
        }

        return getLLMConfig(llmConfigSearch);
    }

    @Transactional
    public LLMConfigInfo changeDefaultLLMConfig(LLMConfigDefaultUpdate llmConfigDefaultUpdate) {
        LLMConfigSearch llmConfigSearch = LLMConfigSearch.ofLLMKey(llmConfigDefaultUpdate.getLlmKey());
        LLMConfigInfo llmConfigInfo = getLLMConfig(llmConfigSearch);
        if (!llmConfigInfo.isEnabled()) {
            throw new RestException(TranslationKey.LLM.Message.LLM_DISABLED_DEFAULT_FAILURE);
        }

        String llmKey = llmConfigDefaultUpdate.getLlmKey();
        llmConfigRepository.selectLLMConfigs(LLMConfigSearch.ofLLMType(llmConfigInfo.getLlmType())).stream()
                .filter(LLMConfigInfo::getIsDefault)
                .findFirst()
                .ifPresent(defaultLLMConfigInfo -> {
                    llmConfigDefaultUpdate.setLlmKey(defaultLLMConfigInfo.getLlmKey());
                    llmConfigDefaultUpdate.setIsDefault(false);
                    llmConfigRepository.updateDefaultLLMConfig(llmConfigDefaultUpdate);
                });

        llmConfigDefaultUpdate.setLlmKey(llmKey);
        llmConfigDefaultUpdate.setIsDefault(true);
        int updatedCount = llmConfigRepository.updateDefaultLLMConfig(llmConfigDefaultUpdate);
        if (updatedCount == 0) {
            throw new RestException(TranslationKey.Common.Message.UPDATE_FAILURE);
        }

        return getLLMConfig(llmConfigSearch);
    }

    public void testLLMConfig(String llmKey) {
        LLMConfigInfo llmConfigInfo = getLLMConfig(LLMConfigSearch.ofLLMKey(llmKey));
        llmConfigClient.postLLMConfigTest(llmConfigInfo.getLlmKey()).unwrap();
    }

    @Transactional
    public void deleteLLMConfig(String llmKey) {
        LLMConfigSearch llmConfigSearch = LLMConfigSearch.ofLLMKey(llmKey);
        LLMConfigInfo llmConfigInfo = getLLMConfig(llmConfigSearch);

        boolean isLastOfType =
                llmConfigRepository.selectLLMConfigs(LLMConfigSearch.ofLLMType(llmConfigInfo.getLlmType())).stream()
                        .allMatch(other -> other.getLlmKey().equals(llmKey));
        if (isLastOfType) {
            throw new RestException(TranslationKey.LLM.Message.LLM_LAST_DELETE_FAILURE);
        }

        if (llmConfigInfo.getIsDefault()) {
            throw new RestException(TranslationKey.LLM.Message.LLM_DEFAULT_DELETE_FAILURE);
        }

        int deletedCount = llmConfigRepository.deleteLLMConfig(llmConfigSearch);
        if (deletedCount == 0) {
            throw new RestException(TranslationKey.Common.Message.DELETE_FAILURE);
        }
    }

    private void validateLLMKeyUnique(String llmKey) {
        boolean isDuplicated = llmConfigRepository
                .selectLLMConfig(LLMConfigSearch.ofLLMKey(llmKey))
                .isPresent();
        if (isDuplicated) {
            throw new RestException(
                    TranslationKey.Common.Message.DUPLICATE_FAILURE, TranslationKey.LLM.Label.LLM_KEY, llmKey);
        }
    }
}

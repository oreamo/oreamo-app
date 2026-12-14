package com.oreamo.llm;

import java.util.List;

import com.oreamo.common.constant.TranslationKey;
import com.oreamo.common.exception.RestException;
import com.oreamo.core.security.SecretCipher;
import com.oreamo.llm.model.LLMDefaultUpdate;
import com.oreamo.llm.model.LLMInfo;
import com.oreamo.llm.model.LLMSave;
import com.oreamo.llm.model.LLMSearch;
import com.oreamo.llm.model.LLMUpdate;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class LLMService {

    private final LLMRepository llmRepository;

    private final LLMClient llmClient;

    private final SecretCipher secretCipher;

    @Transactional(readOnly = true)
    public List<LLMInfo> getLLMs() {
        return llmRepository.selectLLMs(new LLMSearch());
    }

    @Transactional(readOnly = true)
    public LLMInfo getLLM(LLMSearch llmSearch) {
        return llmRepository
                .selectLLM(llmSearch)
                .orElseThrow(() -> new RestException(
                        TranslationKey.Common.Message.NOT_FOUND_FAILURE, TranslationKey.LLM.Label.LLM_MODEL));
    }

    @Transactional
    public LLMInfo saveLLM(LLMSave llmSave) {
        validateLLMKeyUnique(llmSave.getLlmKey());
        llmSave.setLlmModel(llmSave.getLlmModel().strip());
        llmSave.setLlmApiKey(secretCipher.encrypt(llmSave.getLlmApiKey().strip()));

        int createdCount = llmRepository.insertLLM(llmSave);
        if (createdCount == 0) {
            throw new RestException(TranslationKey.Common.Message.CREATE_FAILURE);
        }

        return getLLM(LLMSearch.ofLLMKey(llmSave.getLlmKey()));
    }

    @Transactional
    public LLMInfo updateLLM(LLMUpdate llmUpdate) {
        LLMSearch llmSearch = LLMSearch.ofLLMKey(llmUpdate.getLlmKey());
        LLMInfo llmInfo = getLLM(llmSearch);
        if (llmInfo.isDefaultModel() && !llmUpdate.isEnabled()) {
            throw new RestException(TranslationKey.LLM.Message.LLM_DEFAULT_DISABLE_FAILURE);
        }

        llmUpdate.setLlmModel(llmUpdate.getLlmModel().strip());
        llmUpdate.setLlmApiKey(
                StringUtils.hasText(llmUpdate.getLlmApiKey())
                        ? secretCipher.encrypt(llmUpdate.getLlmApiKey().strip())
                        : null);

        int updatedCount = llmRepository.updateLLM(llmUpdate);
        if (updatedCount == 0) {
            throw new RestException(TranslationKey.Common.Message.UPDATE_FAILURE);
        }

        return getLLM(llmSearch);
    }

    @Transactional
    public LLMInfo changeDefaultLLM(LLMDefaultUpdate llmDefaultUpdate) {
        LLMSearch llmSearch = LLMSearch.ofLLMKey(llmDefaultUpdate.getLlmKey());
        LLMInfo llmInfo = getLLM(llmSearch);
        if (!llmInfo.isEnabled()) {
            throw new RestException(TranslationKey.LLM.Message.LLM_DISABLED_DEFAULT_FAILURE);
        }

        llmRepository.clearDefaultLLM(llmDefaultUpdate);
        int updatedCount = llmRepository.updateDefaultLLM(llmDefaultUpdate);
        if (updatedCount == 0) {
            throw new RestException(TranslationKey.Common.Message.UPDATE_FAILURE);
        }

        return getLLM(llmSearch);
    }

    public void testLLM(String llmKey) {
        LLMInfo llmInfo = getLLM(LLMSearch.ofLLMKey(llmKey));
        llmClient.postLLMTest(llmInfo.getLlmKey()).unwrap();
    }

    @Transactional
    public void deleteLLM(String llmKey) {
        LLMSearch llmSearch = LLMSearch.ofLLMKey(llmKey);
        LLMInfo llmInfo = getLLM(llmSearch);

        boolean isLastOfType = llmRepository.selectLLMs(LLMSearch.ofLLMType(llmInfo.getLlmType())).stream()
                .allMatch(other -> other.getLlmKey().equals(llmKey));
        if (isLastOfType) {
            throw new RestException(TranslationKey.LLM.Message.LLM_LAST_DELETE_FAILURE);
        }

        if (llmInfo.isDefaultModel()) {
            throw new RestException(TranslationKey.LLM.Message.LLM_DEFAULT_DELETE_FAILURE);
        }

        int deletedCount = llmRepository.deleteLLM(llmSearch);
        if (deletedCount == 0) {
            throw new RestException(TranslationKey.Common.Message.DELETE_FAILURE);
        }
    }

    private void validateLLMKeyUnique(String llmKey) {
        boolean isDuplicated =
                llmRepository.selectLLM(LLMSearch.ofLLMKey(llmKey)).isPresent();
        if (isDuplicated) {
            throw new RestException(
                    TranslationKey.Common.Message.DUPLICATE_FAILURE, TranslationKey.LLM.Label.LLM_KEY, llmKey);
        }
    }
}

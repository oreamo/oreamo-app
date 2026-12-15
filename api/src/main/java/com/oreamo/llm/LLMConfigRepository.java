package com.oreamo.llm;

import java.util.List;
import java.util.Optional;

import com.oreamo.llm.model.LLMConfigDefaultUpdate;
import com.oreamo.llm.model.LLMConfigInfo;
import com.oreamo.llm.model.LLMConfigSave;
import com.oreamo.llm.model.LLMConfigSearch;
import com.oreamo.llm.model.LLMConfigUpdate;

import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface LLMConfigRepository {

    List<LLMConfigInfo> selectLLMConfigs(LLMConfigSearch llmConfigSearch);

    Optional<LLMConfigInfo> selectLLMConfig(LLMConfigSearch llmConfigSearch);

    int insertLLMConfig(LLMConfigSave llmConfigSave);

    int updateLLMConfig(LLMConfigUpdate llmConfigUpdate);

    int clearDefaultLLMConfig(LLMConfigDefaultUpdate llmConfigDefaultUpdate);

    int updateDefaultLLMConfig(LLMConfigDefaultUpdate llmConfigDefaultUpdate);

    int deleteLLMConfig(LLMConfigSearch llmConfigSearch);
}

package com.oreamo.llm;

import java.util.List;
import java.util.Optional;

import com.oreamo.llm.model.LLMDefaultUpdate;
import com.oreamo.llm.model.LLMInfo;
import com.oreamo.llm.model.LLMSave;
import com.oreamo.llm.model.LLMSearch;
import com.oreamo.llm.model.LLMUpdate;

import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface LLMRepository {

    List<LLMInfo> selectLLMs(LLMSearch llmSearch);

    Optional<LLMInfo> selectLLM(LLMSearch llmSearch);

    int insertLLM(LLMSave llmSave);

    int updateLLM(LLMUpdate llmUpdate);

    int clearDefaultLLM(LLMDefaultUpdate llmDefaultUpdate);

    int updateDefaultLLM(LLMDefaultUpdate llmDefaultUpdate);

    int deleteLLM(LLMSearch llmSearch);
}

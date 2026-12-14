package com.oreamo.llm;

import com.oreamo.common.dto.RestResponse;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

@FeignClient(name = "llm", url = "${app.agent.base-url}")
public interface LLMClient {

    @PostMapping("/llms/{llmKey}/test")
    RestResponse<Boolean> postLLMTest(@PathVariable("llmKey") String llmKey);
}

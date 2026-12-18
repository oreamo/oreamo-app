package com.oreamo.llm;

import com.oreamo.common.dto.RestResponse;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

@FeignClient(name = "llm-config", url = "${app.agent.base-url}")
public interface LLMConfigClient {

    @PostMapping("/llm-configs/{llmKey}/test")
    RestResponse<Boolean> postLLMConfigTest(@PathVariable("llmKey") String llmKey);
}

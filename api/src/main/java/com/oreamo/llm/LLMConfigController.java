package com.oreamo.llm;

import java.util.List;

import jakarta.validation.Valid;

import com.oreamo.authority.model.ActionCode;
import com.oreamo.common.dto.RestResponse;
import com.oreamo.core.security.Authorize;
import com.oreamo.llm.model.LLMConfigDefaultUpdate;
import com.oreamo.llm.model.LLMConfigInfo;
import com.oreamo.llm.model.LLMConfigSave;
import com.oreamo.llm.model.LLMConfigUpdate;

import org.springframework.web.bind.annotation.*;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import lombok.RequiredArgsConstructor;

@Tag(name = "LLM Config", description = "LLM Config API")
@RestController
@RequiredArgsConstructor
@RequestMapping("/llm-configs")
public class LLMConfigController {

    private final LLMConfigService llmConfigService;

    @Operation(summary = "Get LLM Configs")
    @GetMapping
    @Authorize(actions = ActionCode.ACT_LLM_CONFIG_READ)
    public RestResponse<List<LLMConfigInfo>> getLLMConfigs() {
        List<LLMConfigInfo> llmConfigInfos = llmConfigService.getLLMConfigs();
        return RestResponse.ofSuccess(llmConfigInfos);
    }

    @Operation(summary = "Post LLM Config")
    @PostMapping
    @Authorize(actions = ActionCode.ACT_LLM_CONFIG_CREATE)
    public RestResponse<LLMConfigInfo> postLLMConfig(@Valid @RequestBody LLMConfigSave llmConfigSave) {
        LLMConfigInfo createdLLMConfigInfo = llmConfigService.saveLLMConfig(llmConfigSave);
        return RestResponse.ofSuccess(createdLLMConfigInfo);
    }

    @Operation(summary = "Put LLM Config")
    @PutMapping("/{llmKey}")
    @Authorize(actions = ActionCode.ACT_LLM_CONFIG_UPDATE)
    public RestResponse<LLMConfigInfo> putLLMConfig(@Valid @RequestBody LLMConfigUpdate llmConfigUpdate) {
        LLMConfigInfo updatedLLMConfigInfo = llmConfigService.updateLLMConfig(llmConfigUpdate);
        return RestResponse.ofSuccess(updatedLLMConfigInfo);
    }

    @Operation(summary = "Put Default LLM Config")
    @PutMapping("/{llmKey}/default")
    @Authorize(actions = ActionCode.ACT_LLM_CONFIG_SET_DEFAULT)
    public RestResponse<LLMConfigInfo> putDefaultLLMConfig(
            @ModelAttribute LLMConfigDefaultUpdate llmConfigDefaultUpdate) {
        LLMConfigInfo defaultLLMConfigInfo = llmConfigService.changeDefaultLLMConfig(llmConfigDefaultUpdate);
        return RestResponse.ofSuccess(defaultLLMConfigInfo);
    }

    @Operation(summary = "Post LLM Config Test")
    @PostMapping("/{llmKey}/test")
    @Authorize(actions = ActionCode.ACT_LLM_CONFIG_CONNECTION_TEST)
    public RestResponse<Boolean> postLLMConfigTest(@PathVariable String llmKey) {
        llmConfigService.testLLMConfig(llmKey);
        return RestResponse.ofSuccess(true);
    }

    @Operation(summary = "Delete LLM Config")
    @DeleteMapping("/{llmKey}")
    @Authorize(actions = ActionCode.ACT_LLM_CONFIG_DELETE)
    public RestResponse<Boolean> deleteLLMConfig(@PathVariable String llmKey) {
        llmConfigService.deleteLLMConfig(llmKey);
        return RestResponse.ofSuccess(true);
    }
}

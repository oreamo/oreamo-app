package com.oreamo.llm;

import java.util.List;

import jakarta.validation.Valid;

import com.oreamo.authority.model.ActionCode;
import com.oreamo.common.dto.RestResponse;
import com.oreamo.core.security.Authorize;
import com.oreamo.llm.model.LLMDefaultUpdate;
import com.oreamo.llm.model.LLMInfo;
import com.oreamo.llm.model.LLMSave;
import com.oreamo.llm.model.LLMUpdate;

import org.springframework.web.bind.annotation.*;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import lombok.RequiredArgsConstructor;

@Tag(name = "LLM", description = "LLM API")
@RestController
@RequiredArgsConstructor
@RequestMapping("/llms")
public class LLMController {

    private final LLMService llmService;

    @Operation(summary = "Get LLMs")
    @GetMapping
    @Authorize(action = ActionCode.ACT_LLM_READ)
    public RestResponse<List<LLMInfo>> getLLMs() {
        List<LLMInfo> llmInfos = llmService.getLLMs();
        return RestResponse.ofSuccess(llmInfos);
    }

    @Operation(summary = "Post LLM")
    @PostMapping
    @Authorize(action = ActionCode.ACT_LLM_CREATE)
    public RestResponse<LLMInfo> postLLM(@Valid @RequestBody LLMSave llmSave) {
        LLMInfo createdLLMInfo = llmService.saveLLM(llmSave);
        return RestResponse.ofSuccess(createdLLMInfo);
    }

    @Operation(summary = "Put LLM")
    @PutMapping("/{llmKey}")
    @Authorize(action = ActionCode.ACT_LLM_UPDATE)
    public RestResponse<LLMInfo> putLLM(@Valid @RequestBody LLMUpdate llmUpdate) {
        LLMInfo updatedLLMInfo = llmService.updateLLM(llmUpdate);
        return RestResponse.ofSuccess(updatedLLMInfo);
    }

    @Operation(summary = "Put Default LLM")
    @PutMapping("/{llmKey}/default")
    @Authorize(action = ActionCode.ACT_LLM_SET_DEFAULT)
    public RestResponse<LLMInfo> putDefaultLLM(@ModelAttribute LLMDefaultUpdate llmDefaultUpdate) {
        LLMInfo defaultLLMInfo = llmService.changeDefaultLLM(llmDefaultUpdate);
        return RestResponse.ofSuccess(defaultLLMInfo);
    }

    @Operation(summary = "Post LLM Test")
    @PostMapping("/{llmKey}/test")
    @Authorize(action = ActionCode.ACT_LLM_CONNECTION_TEST)
    public RestResponse<Boolean> postLLMTest(@PathVariable String llmKey) {
        llmService.testLLM(llmKey);
        return RestResponse.ofSuccess(true);
    }

    @Operation(summary = "Delete LLM")
    @DeleteMapping("/{llmKey}")
    @Authorize(action = ActionCode.ACT_LLM_DELETE)
    public RestResponse<Boolean> deleteLLM(@PathVariable String llmKey) {
        llmService.deleteLLM(llmKey);
        return RestResponse.ofSuccess(true);
    }
}

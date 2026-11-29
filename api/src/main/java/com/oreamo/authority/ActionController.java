package com.oreamo.authority;

import java.util.List;

import jakarta.validation.Valid;

import com.github.pagehelper.Page;
import com.oreamo.authority.model.Action;
import com.oreamo.authority.model.ActionCode;
import com.oreamo.authority.model.ActionDelete;
import com.oreamo.authority.model.ActionInfo;
import com.oreamo.authority.model.ActionOperation;
import com.oreamo.authority.model.ActionSave;
import com.oreamo.authority.model.ActionSearch;
import com.oreamo.authority.model.ActionUpdate;
import com.oreamo.authority.model.ActionsSearch;
import com.oreamo.common.dto.PageResponse;
import com.oreamo.common.dto.RestResponse;
import com.oreamo.core.security.Authorize;
import com.oreamo.menu.model.MenuId;

import org.springframework.web.bind.annotation.*;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import lombok.RequiredArgsConstructor;

@Tag(name = "Action", description = "Action API")
@RestController
@RequiredArgsConstructor
@RequestMapping("/actions")
public class ActionController {

    private final ActionService actionService;

    @Operation(summary = "Get Actions")
    @GetMapping
    @Authorize(menuId = MenuId.AUTHORITY_MANAGEMENT, actionCode = ActionCode.READ)
    public RestResponse<PageResponse<Action>> getActions(@ModelAttribute ActionsSearch actionsSearch) {
        Page<Action> actions = actionService.getActions(actionsSearch);
        return RestResponse.ofSuccess(PageResponse.ofPage(actions));
    }

    @Operation(summary = "Get Action Infos")
    @GetMapping("/infos")
    public RestResponse<List<ActionInfo>> getActionInfos() {
        Page<Action> actions = actionService.getActions(ActionsSearch.ofEnabled());
        List<ActionInfo> actionInfos =
                actions.stream().map(Action::toActionInfo).toList();
        return RestResponse.ofSuccess(actionInfos);
    }

    @Operation(summary = "Get Action")
    @GetMapping("/{actionCode}")
    @Authorize(menuId = MenuId.AUTHORITY_MANAGEMENT, actionCode = ActionCode.READ)
    public RestResponse<Action> getAction(@ModelAttribute ActionSearch actionSearch) {
        Action foundAction = actionService.getAction(actionSearch);
        return RestResponse.ofSuccess(foundAction);
    }

    @Operation(summary = "Post Action")
    @PostMapping
    @Authorize(menuId = MenuId.AUTHORITY_MANAGEMENT, actionCode = ActionCode.WRITE)
    public RestResponse<Action> postAction(@Valid @RequestBody ActionSave actionSave) {
        Action createdAction = actionService.saveAction(actionSave);
        return RestResponse.ofSuccess(createdAction);
    }

    @Operation(summary = "Put Action")
    @PutMapping("/{actionCode}")
    @Authorize(menuId = MenuId.AUTHORITY_MANAGEMENT, actionCode = ActionCode.WRITE)
    public RestResponse<Void> putAction(@Valid @RequestBody ActionUpdate actionUpdate) {
        actionService.updateAction(actionUpdate);
        return RestResponse.ofSuccess(null);
    }

    @Operation(summary = "Delete Action")
    @DeleteMapping("/{actionCode}")
    @Authorize(menuId = MenuId.AUTHORITY_MANAGEMENT, actionCode = ActionCode.WRITE)
    public RestResponse<Boolean> deleteAction(@Valid @RequestBody ActionDelete actionDelete) {
        actionService.deleteAction(actionDelete);
        return RestResponse.ofSuccess(true);
    }

    @Operation(summary = "Operate Actions")
    @PostMapping("/operation")
    @Authorize(menuId = MenuId.AUTHORITY_MANAGEMENT, actionCode = ActionCode.WRITE)
    public RestResponse<Boolean> operationActions(@Valid @RequestBody ActionOperation actionOperation) {
        actionService.operateActions(actionOperation);
        return RestResponse.ofSuccess(true);
    }
}

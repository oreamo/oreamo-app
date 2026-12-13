package com.oreamo.authority.model;

import com.oreamo.common.model.DataRecord;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class Action extends DataRecord {

    @Schema(description = "Action Code")
    private String actionCode;

    @Schema(description = "Action Name")
    private String actionName;

    @Schema(description = "Action Type", example = "ACCESS")
    private String actionType;

    @Schema(description = "Action Description")
    private String actionDescription;

    @Schema(description = "Sort Order")
    private Integer sortOrder;

    public boolean isAccess() {
        return ActionType.ofValue(actionType).isAccess();
    }

    public ActionInfo toActionInfo() {
        return ActionInfo.builder()
                .actionCode(actionCode)
                .actionName(actionName)
                .actionType(actionType)
                .build();
    }
}

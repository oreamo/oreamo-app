package com.oreamo.authority.model;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ActionInfo {

    @Schema(description = "Action Code")
    private String actionCode;

    @Schema(description = "Action Name")
    private String actionName;

    @Schema(description = "Action Type")
    private String actionType;
}

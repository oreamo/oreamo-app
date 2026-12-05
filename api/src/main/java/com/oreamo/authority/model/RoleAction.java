package com.oreamo.authority.model;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class RoleAction {

    @Schema(description = "Action Code", example = "ACT_ROLE_READ")
    private String actionCode;

    public boolean isGranted(ActionCode actionCode) {
        return actionCode.getValue().equals(this.actionCode);
    }
}

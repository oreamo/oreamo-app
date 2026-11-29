package com.oreamo.authority.model;

import com.oreamo.menu.model.MenuId;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class RoleAction {

    @Schema(description = "Menu ID", example = "CODE_MANAGEMENT")
    private String menuId;

    @Schema(description = "Action Code", example = "READ")
    private String actionCode;

    public boolean isGranted(MenuId menuId, ActionCode actionCode) {
        return menuId.getValue().equals(this.menuId) && actionCode.getValue().equals(this.actionCode);
    }

    public boolean isReadable() {
        return ActionCode.READ.getValue().equals(actionCode);
    }
}

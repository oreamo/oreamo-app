package com.oreamo.user.model;

import java.util.List;

import com.oreamo.authority.model.RoleAction;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(description = "user Information")
public class SessionUserInfo {

    @Schema(description = "Username", example = "oreamo-service")
    private String username;

    @Schema(description = "Name", example = "Admin")
    private String name;

    @Schema(description = "Email", example = "user@example.com")
    private String email;

    @Schema(description = "Role Code", example = "ROLE_SERVICE_ADMIN")
    private String roleCode;

    @Schema(description = "Role Actions")
    private List<RoleAction> roleActions;

    @Schema(description = "Profile Image File Group ID")
    private String profileImageFileGroupId;

    @Schema(description = "Profile Image File ID")
    private String profileImageFileId;
}

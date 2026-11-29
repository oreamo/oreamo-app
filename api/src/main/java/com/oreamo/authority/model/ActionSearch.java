package com.oreamo.authority.model;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ActionSearch {

    @Schema(description = "Action Code")
    private String actionCode;

    public static ActionSearch ofActionCode(String actionCode) {
        return ActionSearch.builder().actionCode(actionCode).build();
    }
}

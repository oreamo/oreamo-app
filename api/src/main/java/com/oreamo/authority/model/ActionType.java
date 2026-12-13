package com.oreamo.authority.model;

import com.oreamo.common.enums.ValueEnum;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ActionType implements ValueEnum {
    ACCESS("ACCESS"),
    FUNCTION("FUNCTION");

    private final String value;

    public static ActionType ofValue(String value) {
        return ValueEnum.ofValue(ActionType.class, value);
    }

    public boolean isAccess() {
        return this.equals(ACCESS);
    }
}

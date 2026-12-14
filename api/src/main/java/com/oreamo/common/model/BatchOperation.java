package com.oreamo.common.model;

public interface BatchOperation {

    boolean hasSaveTargets();

    boolean hasUpdateTargets();

    boolean hasDeleteTargets();
}

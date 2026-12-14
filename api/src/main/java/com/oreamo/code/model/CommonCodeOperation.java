package com.oreamo.code.model;

import java.util.List;

import jakarta.validation.Valid;

import com.oreamo.common.model.BatchOperation;
import com.oreamo.common.model.OperationAuthor;

import org.springframework.util.CollectionUtils;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class CommonCodeOperation extends OperationAuthor implements BatchOperation {

    @Valid
    private List<CommonCodeSave> commonCodeSaves;

    @Valid
    private List<CommonCodeUpdate> commonCodeUpdates;

    @Valid
    private List<CommonCodeDelete> commonCodeDeletes;

    @Override
    public boolean hasSaveTargets() {
        return !CollectionUtils.isEmpty(commonCodeSaves);
    }

    @Override
    public boolean hasUpdateTargets() {
        return !CollectionUtils.isEmpty(commonCodeUpdates);
    }

    @Override
    public boolean hasDeleteTargets() {
        return !CollectionUtils.isEmpty(commonCodeDeletes);
    }

    @Override
    public void setAuthor(String author) {
        super.setAuthor(author);

        if (hasSaveTargets()) {
            commonCodeSaves.forEach(commonCodeSave -> commonCodeSave.setAuthor(author));
        }

        if (hasUpdateTargets()) {
            commonCodeUpdates.forEach(commonCodeUpdate -> commonCodeUpdate.setAuthor(author));
        }

        if (hasDeleteTargets()) {
            commonCodeDeletes.forEach(commonCodeDelete -> commonCodeDelete.setAuthor(author));
        }
    }
}

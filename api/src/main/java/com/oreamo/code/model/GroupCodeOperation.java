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
public class GroupCodeOperation extends OperationAuthor implements BatchOperation {

    @Valid
    private List<GroupCodeSave> groupCodeSaves;

    @Valid
    private List<GroupCodeUpdate> groupCodeUpdates;

    @Valid
    private List<GroupCodeDelete> groupCodeDeletes;

    @Override
    public boolean hasSaveTargets() {
        return !CollectionUtils.isEmpty(groupCodeSaves);
    }

    @Override
    public boolean hasUpdateTargets() {
        return !CollectionUtils.isEmpty(groupCodeUpdates);
    }

    @Override
    public boolean hasDeleteTargets() {
        return !CollectionUtils.isEmpty(groupCodeDeletes);
    }

    @Override
    public void setAuthor(String author) {
        super.setAuthor(author);

        if (hasSaveTargets()) {
            groupCodeSaves.forEach(groupCodeSave -> groupCodeSave.setAuthor(author));
        }

        if (hasUpdateTargets()) {
            groupCodeUpdates.forEach(groupCodeUpdate -> groupCodeUpdate.setAuthor(author));
        }

        if (hasDeleteTargets()) {
            groupCodeDeletes.forEach(groupCodeDelete -> groupCodeDelete.setAuthor(author));
        }
    }
}

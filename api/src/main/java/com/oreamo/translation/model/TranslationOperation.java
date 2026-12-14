package com.oreamo.translation.model;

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
public class TranslationOperation extends OperationAuthor implements BatchOperation {

    @Valid
    private List<TranslationSave> translationSaves;

    @Valid
    private List<TranslationUpdate> translationUpdates;

    @Valid
    private List<TranslationDelete> translationDeletes;

    @Override
    public boolean hasSaveTargets() {
        return !CollectionUtils.isEmpty(translationSaves);
    }

    @Override
    public boolean hasUpdateTargets() {
        return !CollectionUtils.isEmpty(translationUpdates);
    }

    @Override
    public boolean hasDeleteTargets() {
        return !CollectionUtils.isEmpty(translationDeletes);
    }

    @Override
    public void setAuthor(String author) {
        super.setAuthor(author);

        if (hasSaveTargets()) {
            translationSaves.forEach(translationSave -> translationSave.setAuthor(author));
        }

        if (hasUpdateTargets()) {
            translationUpdates.forEach(translationUpdate -> translationUpdate.setAuthor(author));
        }

        if (hasDeleteTargets()) {
            translationDeletes.forEach(translationDelete -> translationDelete.setAuthor(author));
        }
    }
}

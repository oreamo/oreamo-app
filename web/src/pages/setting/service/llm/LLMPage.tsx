import { useState } from "react";

import { styled } from "@mui/material";

import { Button } from "@/components/common/button/Button";
import { Accordion } from "@/components/common/display/Accordion";
import { Callout } from "@/components/common/display/Callout";
import { Text } from "@/components/common/display/Text";
import { Flex } from "@/components/common/layout/Flex";
import { ACTION } from "@/constants/action-constant";
import { TRANSLATION_KEY } from "@/constants/translation-constant";
import { useAuthorization } from "@/hooks/useAuthorization";
import { useCodeOptions } from "@/hooks/useCodeOptions";
import { useTranslate } from "@/hooks/useTranslate";
import { PageLayout } from "@/pages/_components/PageLayout";
import { LLMAccordion } from "@/pages/setting/service/llm/_components/LLMAccordion";
import { LLMAddForm } from "@/pages/setting/service/llm/_components/LLMAddForm";
import { useLLMs } from "@/resources/llm/useLLMs";

export function LLMPage() {
  const [isAdding, setIsAdding] = useState(false);

  const { hasAction } = useAuthorization();
  const { translate } = useTranslate();
  const { getCodeOptions } = useCodeOptions(["LLM_TYPE"]);

  const { data: llms, isPending } = useLLMs();

  const handleAddClick = () => {
    setIsAdding(true);
  };

  const handleAddClose = () => {
    setIsAdding(false);
  };

  if (isPending) return null;

  const hasCreateAction = hasAction(ACTION.ACT_LLM_CREATE);
  const defaultModels = getCodeOptions("LLM_TYPE").map((option) => {
    return {
      typeName: option.label,
      llm: llms?.find((llm) => {
        return llm.llmType === option.value && llm.defaultModel;
      }),
    };
  });
  const isDefaultModelMissing = defaultModels.some((defaultModel) => {
    return !defaultModel.llm;
  });
  const isDefaultModelConfigured =
    defaultModels.length > 0 && !isDefaultModelMissing;

  return (
    <PageLayout>
      {isDefaultModelMissing && (
        <Callout
          type="warning"
          title={translate(TRANSLATION_KEY.llm.message.DEFAULT_GUIDE_TITLE)}
        >
          <Text size="sm" whiteSpace="pre-line">
            {translate(TRANSLATION_KEY.llm.message.DEFAULT_GUIDE)}
          </Text>
        </Callout>
      )}
      {isDefaultModelConfigured && (
        <Callout
          type="success"
          title={translate(
            TRANSLATION_KEY.llm.message.DEFAULT_CONFIGURED_TITLE,
          )}
        >
          {defaultModels.map(({ typeName, llm }) => {
            return (
              <Text key={llm?.llmKey} size="sm">
                {typeName}: {llm?.llmKey} ({llm?.llmModel})
              </Text>
            );
          })}
          <Text size="sm">
            {translate(TRANSLATION_KEY.llm.message.DEFAULT_CONFIGURED_GUIDE)}
          </Text>
        </Callout>
      )}
      <Accordion.Group>
        {llms?.map((llm) => {
          return <LLMAccordion key={llm.llmKey} llm={llm} />;
        })}
      </Accordion.Group>
      {isAdding && <LLMAddForm onClose={handleAddClose} />}
      {!isAdding && (
        <StyledLLMPageContainer direction="column">
          <Button
            fullWidth
            startIconName="Add"
            disabled={!hasCreateAction}
            onClick={handleAddClick}
          >
            {translate(TRANSLATION_KEY.llm.label.LLM_ADD)}
          </Button>
        </StyledLLMPageContainer>
      )}
    </PageLayout>
  );
}

const StyledLLMPageContainer = styled(Flex)(({ theme }) => ({
  "& > button": {
    padding: theme.spacing(3),

    border: `1px dashed ${theme.palette.scale[400]}`,
    borderRadius: theme.shape.borderRadiusScale.lg,

    color: theme.palette.text.secondary,

    "&:hover": {
      borderColor: theme.palette.primary.main,
      color: theme.palette.primary.main,
    },
  },
}));

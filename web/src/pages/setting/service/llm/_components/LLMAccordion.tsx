import { Accordion } from "@/components/common/display/Accordion";
import { Chip } from "@/components/common/display/Chip";
import { Text } from "@/components/common/display/Text";
import { Flex } from "@/components/common/layout/Flex";
import { TRANSLATION_KEY } from "@/constants/translation-constant";
import { useCodeOptions } from "@/hooks/useCodeOptions";
import { useTranslate } from "@/hooks/useTranslate";
import { DataStatus } from "@/models/common-model";
import { LLM } from "@/models/llm-model";
import { LLMForm } from "@/pages/setting/service/llm/_components/LLMForm";

interface LLMAccordionProps {
  llm: LLM;
}

export function LLMAccordion({ llm }: LLMAccordionProps) {
  const { getCodeOptions } = useCodeOptions([
    "LLM_TYPE",
    "LLM_PROVIDER",
    "DATA_STATUS",
  ]);
  const { translate } = useTranslate();

  const typeName =
    getCodeOptions("LLM_TYPE").find((option) => option.value === llm.llmType)
      ?.label ?? llm.llmType;
  const providerName =
    getCodeOptions("LLM_PROVIDER").find(
      (option) => option.value === llm.llmProvider,
    )?.label ?? llm.llmProvider;
  const statusName =
    getCodeOptions("DATA_STATUS").find(
      (option) => option.value === llm.dataStatus,
    )?.label ?? llm.dataStatus;

  return (
    <Accordion>
      <Accordion.Summary>
        <Flex align="center" gap={2} wrap grow>
          <Chip label={typeName} size="small" />
          <Text weight="bold" breakWord>
            {llm.llmKey}
          </Text>
          <Text size="sm" breakWord>
            {llm.llmModel}
          </Text>
          <Text size="sm" color="secondary">
            {providerName}
          </Text>
          {llm.defaultModel && (
            <Chip
              label={translate(TRANSLATION_KEY.llm.label.DEFAULT_MODEL)}
              size="small"
              color="primary"
            />
          )}
          {llm.dataStatus === DataStatus.DISABLED && (
            <Chip label={statusName} size="small" />
          )}
        </Flex>
      </Accordion.Summary>
      <Accordion.Details>
        <LLMForm llm={llm} />
      </Accordion.Details>
    </Accordion>
  );
}

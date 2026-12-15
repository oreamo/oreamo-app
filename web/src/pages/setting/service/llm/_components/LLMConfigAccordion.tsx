import { Accordion } from "@/components/common/display/Accordion";
import { Chip } from "@/components/common/display/Chip";
import { Text } from "@/components/common/display/Text";
import { Flex } from "@/components/common/layout/Flex";
import { TRANSLATION_KEY } from "@/constants/translation-constant";
import { useCodeOptions } from "@/hooks/useCodeOptions";
import { useTranslate } from "@/hooks/useTranslate";
import { DataStatus } from "@/models/common-model";
import { LLMConfig } from "@/models/llm-config-model";
import { LLMConfigForm } from "@/pages/setting/service/llm/_components/LLMConfigForm";

interface LLMConfigAccordionProps {
  llmConfig: LLMConfig;
}

export function LLMConfigAccordion({ llmConfig }: LLMConfigAccordionProps) {
  const { getCodeOptions } = useCodeOptions([
    "LLM_TYPE",
    "LLM_PROVIDER",
    "DATA_STATUS",
  ]);
  const { translate } = useTranslate();

  const typeName =
    getCodeOptions("LLM_TYPE").find(
      (option) => option.value === llmConfig.llmType,
    )?.label ?? llmConfig.llmType;
  const providerName =
    getCodeOptions("LLM_PROVIDER").find(
      (option) => option.value === llmConfig.llmProvider,
    )?.label ?? llmConfig.llmProvider;
  const statusName =
    getCodeOptions("DATA_STATUS").find(
      (option) => option.value === llmConfig.dataStatus,
    )?.label ?? llmConfig.dataStatus;

  return (
    <Accordion>
      <Accordion.Summary>
        <Flex align="center" gap={2} wrap grow>
          <Text weight="bold" breakWord>
            {llmConfig.llmKey}
          </Text>
          <Chip label={typeName} size="small" />
          <Text size="sm" color="secondary">
            {providerName}
          </Text>
          <Text size="sm" breakWord>
            {llmConfig.llmModel}
          </Text>
          {llmConfig.isDefault && (
            <Chip
              label={translate(TRANSLATION_KEY.llm.label.DEFAULT_MODEL)}
              size="small"
              color="primary"
            />
          )}
          {llmConfig.dataStatus === DataStatus.DISABLED && (
            <Chip label={statusName} size="small" />
          )}
        </Flex>
      </Accordion.Summary>
      <Accordion.Details>
        <LLMConfigForm llmConfig={llmConfig} />
      </Accordion.Details>
    </Accordion>
  );
}

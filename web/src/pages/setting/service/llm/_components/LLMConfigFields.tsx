import { ReactNode } from "react";

import { Text } from "@/components/common/display/Text";
import { Flex } from "@/components/common/layout/Flex";
import { DetailForm } from "@/components/data-form/components/DetailForm";
import { SelectInputField } from "@/components/data-form/components/SelectInputField";
import { TextInputField } from "@/components/data-form/components/TextInputField";
import { TRANSLATION_KEY } from "@/constants/translation-constant";
import { useCodeOptions } from "@/hooks/useCodeOptions";
import { useTranslate } from "@/hooks/useTranslate";
import { LLMConfigUpdate } from "@/models/llm-config-model";
import { convertToKey } from "@/utils/key-converter";

interface LLMConfigFieldsProps {
  isRegistered?: boolean;
  readonly?: boolean;
  children?: ReactNode;
}

export function LLMConfigFields({
  isRegistered = false,
  readonly = false,
  children,
}: LLMConfigFieldsProps) {
  const { getCodeOptions } = useCodeOptions(["LLM_PROVIDER", "DATA_STATUS"]);
  const { translate } = useTranslate();

  const apiKeyGuideKey = isRegistered
    ? TRANSLATION_KEY.llm.message.API_KEY_KEEP_GUIDE
    : TRANSLATION_KEY.llm.message.API_KEY_GUIDE;

  return (
    <>
      <DetailForm.Item
        title={translate(TRANSLATION_KEY.llm.label.LLM_KEY)}
        required
      >
        <Flex direction="column" gap={0.5} fullWidth>
          <TextInputField<LLMConfigUpdate, "llmKey">
            name="llmKey"
            label={translate(TRANSLATION_KEY.llm.label.LLM_KEY)}
            format={convertToKey}
            required
            readonly={isRegistered || readonly}
            maxLength={100}
          />
          <Text size="sm" color="secondary">
            {translate(TRANSLATION_KEY.llm.message.KEY_GUIDE)}
          </Text>
        </Flex>
      </DetailForm.Item>
      {children}
      <DetailForm.Item
        title={translate(TRANSLATION_KEY.llm.label.LLM_PROVIDER)}
        required
      >
        <SelectInputField<LLMConfigUpdate, "llmProvider">
          name="llmProvider"
          label={translate(TRANSLATION_KEY.llm.label.LLM_PROVIDER)}
          options={getCodeOptions("LLM_PROVIDER")}
          required
          readonly={readonly}
        />
      </DetailForm.Item>
      <DetailForm.Item
        title={translate(TRANSLATION_KEY.llm.label.LLM_MODEL)}
        required
      >
        <Flex direction="column" gap={0.5} fullWidth>
          <TextInputField<LLMConfigUpdate, "llmModel">
            name="llmModel"
            label={translate(TRANSLATION_KEY.llm.label.LLM_MODEL)}
            required
            readonly={readonly}
            maxLength={200}
          />
          <Text size="sm" color="secondary">
            {translate(TRANSLATION_KEY.llm.message.MODEL_GUIDE)}
          </Text>
        </Flex>
      </DetailForm.Item>
      <DetailForm.Item
        title={translate(TRANSLATION_KEY.llm.label.LLM_API_KEY)}
        required={!isRegistered}
      >
        <Flex direction="column" gap={0.5} fullWidth>
          <TextInputField<LLMConfigUpdate, "llmApiKey">
            name="llmApiKey"
            label={translate(TRANSLATION_KEY.llm.label.LLM_API_KEY)}
            required={!isRegistered}
            readonly={readonly}
            maxLength={200}
            renderProps={{ type: "password" }}
          />
          <Text size="sm" color="secondary">
            {translate(apiKeyGuideKey)}
          </Text>
        </Flex>
      </DetailForm.Item>
      <DetailForm.Item
        title={translate(TRANSLATION_KEY.common.label.DATA_STATUS)}
        required
      >
        <SelectInputField<LLMConfigUpdate, "dataStatus">
          name="dataStatus"
          label={translate(TRANSLATION_KEY.common.label.DATA_STATUS)}
          options={getCodeOptions("DATA_STATUS")}
          required
          readonly={readonly}
        />
      </DetailForm.Item>
    </>
  );
}

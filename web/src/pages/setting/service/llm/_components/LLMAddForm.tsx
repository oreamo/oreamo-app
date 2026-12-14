import { Button } from "@/components/common/button/Button";
import { Card } from "@/components/common/display/Card";
import { Text } from "@/components/common/display/Text";
import { Flex } from "@/components/common/layout/Flex";
import { DetailForm } from "@/components/data-form/components/DetailForm";
import { SelectInputField } from "@/components/data-form/components/SelectInputField";
import { useDataForm } from "@/components/data-form/hooks/useDataForm";
import { TRANSLATION_KEY } from "@/constants/translation-constant";
import { useCodeOptions } from "@/hooks/useCodeOptions";
import { useTranslate } from "@/hooks/useTranslate";
import { DataStatus } from "@/models/common-model";
import { LLMSave } from "@/models/llm-model";
import { LLMFields } from "@/pages/setting/service/llm/_components/LLMFields";
import { useLLMSave } from "@/resources/llm/useLLMSave";
import { useSystemConfirm } from "@/stores/system-dialog-store";
import { useSystemToast } from "@/stores/system-toast-store";

interface LLMAddFormProps {
  onClose: () => void;
}

export function LLMAddForm({ onClose }: LLMAddFormProps) {
  const confirm = useSystemConfirm();
  const toast = useSystemToast();

  const { getCodeOptions } = useCodeOptions(["LLM_TYPE"]);
  const { translate } = useTranslate();

  const { mutate: saveLLM } = useLLMSave();

  const { form, handleSubmit, handleEnter } = useDataForm<LLMSave>({
    defaultValues: {
      llmKey: "",
      llmType: "",
      llmProvider: "",
      llmModel: "",
      llmApiKey: "",
      dataStatus: DataStatus.ENABLED,
    },
    onValid: (data) => {
      confirm({
        content: translate(TRANSLATION_KEY.llm.message.LLM_SAVE_CONFIRM),
        onConfirm: () => {
          saveLLM(data, {
            onSuccess: () => {
              toast({
                type: "success",
                message: translate(
                  TRANSLATION_KEY.llm.message.LLM_SAVE_SUCCESS,
                ),
              });
              onClose();
            },
          });
        },
      });
    },
  });

  const handleCancelClick = () => {
    onClose();
  };

  return (
    <Card>
      <Text weight="bold">{translate(TRANSLATION_KEY.llm.label.LLM_ADD)}</Text>
      <Flex direction="column" gap={3}>
        <DetailForm form={form} onEnter={handleEnter}>
          <LLMFields>
            <DetailForm.Item
              title={translate(TRANSLATION_KEY.llm.label.LLM_TYPE)}
              required
            >
              <SelectInputField<LLMSave, "llmType">
                name="llmType"
                label={translate(TRANSLATION_KEY.llm.label.LLM_TYPE)}
                options={getCodeOptions("LLM_TYPE")}
                required
              />
            </DetailForm.Item>
          </LLMFields>
        </DetailForm>
        <Flex justify="end" gap={2}>
          <Button type="button" variant="outlined" onClick={handleCancelClick}>
            {translate(TRANSLATION_KEY.common.label.CANCEL)}
          </Button>
          <Button type="button" variant="contained" onClick={handleSubmit}>
            {translate(TRANSLATION_KEY.common.label.SAVE)}
          </Button>
        </Flex>
      </Flex>
    </Card>
  );
}

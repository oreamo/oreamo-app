import { useFormState } from "react-hook-form";

import { Button } from "@/components/common/button/Button";
import { IconButton } from "@/components/common/button/IconButton";
import { Flex } from "@/components/common/layout/Flex";
import { DetailForm } from "@/components/data-form/components/DetailForm";
import { useDataForm } from "@/components/data-form/hooks/useDataForm";
import { ACTION } from "@/constants/action-constant";
import { TRANSLATION_KEY } from "@/constants/translation-constant";
import { useAuthorization } from "@/hooks/useAuthorization";
import { useTranslate } from "@/hooks/useTranslate";
import { DataStatus } from "@/models/common-model";
import { LLM, LLMUpdate } from "@/models/llm-model";
import { LLMFields } from "@/pages/setting/service/llm/_components/LLMFields";
import { useLLMDefaultUpdate } from "@/resources/llm/useLLMDefaultUpdate";
import { useLLMDelete } from "@/resources/llm/useLLMDelete";
import { useLLMs } from "@/resources/llm/useLLMs";
import { useLLMTest } from "@/resources/llm/useLLMTest";
import { useLLMUpdate } from "@/resources/llm/useLLMUpdate";
import { useSystemConfirm } from "@/stores/system-dialog-store";
import { useSystemToast } from "@/stores/system-toast-store";

interface LLMFormProps {
  llm: LLM;
}

export function LLMForm({ llm }: LLMFormProps) {
  const confirm = useSystemConfirm();
  const toast = useSystemToast();

  const { hasAction } = useAuthorization();
  const { translate } = useTranslate();

  const hasUpdateAction = hasAction(ACTION.ACT_LLM_UPDATE);
  const hasDeleteAction = hasAction(ACTION.ACT_LLM_DELETE);
  const hasSetDefaultAction = hasAction(ACTION.ACT_LLM_SET_DEFAULT);
  const hasConnectionTestAction = hasAction(ACTION.ACT_LLM_CONNECTION_TEST);

  const { data: llms } = useLLMs();
  const { mutate: updateLLM } = useLLMUpdate({ llmKey: llm.llmKey });
  const { mutate: updateDefaultLLM } = useLLMDefaultUpdate({
    llmKey: llm.llmKey,
  });
  const { mutate: deleteLLM } = useLLMDelete({ llmKey: llm.llmKey });
  const { mutate: testLLM, isPending: isTesting } = useLLMTest({
    llmKey: llm.llmKey,
  });

  const { form, handleSubmit, handleEnter } = useDataForm<LLMUpdate>({
    values: {
      llmKey: llm.llmKey,
      llmProvider: llm.llmProvider,
      llmModel: llm.llmModel,
      llmApiKey: "",
      dataStatus: llm.dataStatus,
    },
    onValid: (data) => {
      if (!hasUpdateAction) return;

      confirm({
        content: translate(TRANSLATION_KEY.llm.message.LLM_SAVE_CONFIRM),
        onConfirm: () => {
          updateLLM(data, {
            onSuccess: () => {
              form.resetField("llmApiKey");
              toast({
                type: "success",
                message: translate(
                  TRANSLATION_KEY.llm.message.LLM_SAVE_SUCCESS,
                ),
              });
            },
          });
        },
      });
    },
  });
  const { isDirty } = useFormState({ control: form.control });

  const handleResetClick = () => {
    form.reset();
  };

  const handleTestClick = () => {
    testLLM(undefined, {
      onSuccess: () => {
        toast({
          type: "success",
          message: translate(TRANSLATION_KEY.llm.message.LLM_TEST_SUCCESS),
        });
      },
    });
  };

  const handleDefaultClick = () => {
    confirm({
      content: translate(TRANSLATION_KEY.llm.message.DEFAULT_CONFIRM),
      onConfirm: () => {
        updateDefaultLLM(undefined, {
          onSuccess: () => {
            toast({
              type: "success",
              message: translate(TRANSLATION_KEY.llm.message.DEFAULT_SUCCESS),
            });
          },
        });
      },
    });
  };

  const handleDeleteClick = () => {
    confirm({
      content: translate(TRANSLATION_KEY.common.message.DELETE_CONFIRM, {
        deleteTarget: TRANSLATION_KEY.llm.label.LLM_MODEL,
        deleteTargetValue: llm.llmModel,
      }),
      onConfirm: () => {
        deleteLLM(undefined, {
          onSuccess: () => {
            toast({
              type: "success",
              message: translate(
                TRANSLATION_KEY.common.message.DELETE_SUCCESS,
                {
                  deleteTarget: TRANSLATION_KEY.llm.label.LLM_MODEL,
                  deleteTargetValue: llm.llmModel,
                },
              ),
            });
          },
        });
      },
    });
  };

  const isDisabled = llm.dataStatus === DataStatus.DISABLED;
  const showDefaultButton = !llm.isDefault;
  const hasSameTypeLLM = llms?.some((other) => {
    return other.llmKey !== llm.llmKey && other.llmType === llm.llmType;
  });
  const isNotDeletable = llm.isDefault || !hasSameTypeLLM;
  const testDisabledTooltip = (() => {
    if (isDirty && hasConnectionTestAction && !isDisabled) {
      return {
        message: translate(TRANSLATION_KEY.llm.message.LLM_TEST_UNSAVED_GUIDE),
      };
    }
  })();

  return (
    <Flex direction="column" gap={3}>
      <DetailForm form={form} onEnter={handleEnter}>
        <LLMFields isRegistered readonly={!hasUpdateAction} />
      </DetailForm>
      <Flex justify="between" gap={2}>
        <Flex align="center" gap={2}>
          <Button
            type="button"
            variant="outlined"
            disabled={!hasConnectionTestAction || isDisabled || isDirty}
            loading={isTesting}
            disabledTooltip={testDisabledTooltip}
            onClick={handleTestClick}
          >
            {translate(TRANSLATION_KEY.llm.label.LLM_TEST)}
          </Button>
          {isDirty && (
            <IconButton
              iconName="Refresh"
              variant="outlined"
              onClick={handleResetClick}
            />
          )}
        </Flex>
        <Flex gap={2}>
          <Button
            type="button"
            variant="outlined"
            disabled={!hasDeleteAction || isNotDeletable}
            onClick={handleDeleteClick}
          >
            {translate(TRANSLATION_KEY.common.label.DELETE)}
          </Button>
          {showDefaultButton && (
            <Button
              type="button"
              variant="outlined"
              disabled={!hasSetDefaultAction || isDisabled}
              onClick={handleDefaultClick}
            >
              {translate(TRANSLATION_KEY.llm.label.SET_DEFAULT)}
            </Button>
          )}
          <Button
            type="button"
            variant="contained"
            disabled={!hasUpdateAction}
            onClick={handleSubmit}
          >
            {translate(TRANSLATION_KEY.common.label.SAVE)}
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
}

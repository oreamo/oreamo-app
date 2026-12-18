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
import { LLMConfig, LLMConfigUpdate } from "@/models/llm-config-model";
import { LLMConfigFields } from "@/pages/setting/service/llm/_components/LLMConfigFields";
import { useLLMConfigArchive } from "@/resources/llm/useLLMConfigArchive";
import { useLLMConfigDefaultUpdate } from "@/resources/llm/useLLMConfigDefaultUpdate";
import { useLLMConfigDelete } from "@/resources/llm/useLLMConfigDelete";
import { useLLMConfigRestore } from "@/resources/llm/useLLMConfigRestore";
import { useLLMConfigTest } from "@/resources/llm/useLLMConfigTest";
import { useLLMConfigUpdate } from "@/resources/llm/useLLMConfigUpdate";
import { useSystemConfirm } from "@/stores/system-dialog-store";
import { useSystemToast } from "@/stores/system-toast-store";

interface LLMConfigFormProps {
  llmConfig: LLMConfig;
}

export function LLMConfigForm({ llmConfig }: LLMConfigFormProps) {
  const confirm = useSystemConfirm();
  const toast = useSystemToast();

  const { hasAction } = useAuthorization();
  const { translate } = useTranslate();

  const hasUpdateAction = hasAction(ACTION.ACT_LLM_CONFIG_UPDATE);
  const hasArchiveAction = hasAction(ACTION.ACT_LLM_CONFIG_ARCHIVE);
  const hasRestoreAction = hasAction(ACTION.ACT_LLM_CONFIG_RESTORE);
  const hasDeleteAction = hasAction(ACTION.ACT_LLM_CONFIG_DELETE);
  const hasSetDefaultAction = hasAction(ACTION.ACT_LLM_CONFIG_SET_DEFAULT);
  const hasConnectionTestAction = hasAction(
    ACTION.ACT_LLM_CONFIG_CONNECTION_TEST,
  );

  const { mutate: updateLLMConfig } = useLLMConfigUpdate({
    llmKey: llmConfig.llmKey,
  });
  const { mutate: updateDefaultLLMConfig } = useLLMConfigDefaultUpdate({
    llmKey: llmConfig.llmKey,
  });
  const { mutate: archiveLLMConfig } = useLLMConfigArchive({
    llmKey: llmConfig.llmKey,
  });
  const { mutate: restoreLLMConfig } = useLLMConfigRestore({
    llmKey: llmConfig.llmKey,
  });
  const { mutate: deleteLLMConfig } = useLLMConfigDelete({
    llmKey: llmConfig.llmKey,
  });
  const { mutate: testLLMConfig, isPending: isTesting } = useLLMConfigTest({
    llmKey: llmConfig.llmKey,
  });

  const { form, handleSubmit, handleEnter } = useDataForm<LLMConfigUpdate>({
    values: {
      llmKey: llmConfig.llmKey,
      llmProvider: llmConfig.llmProvider,
      llmModel: llmConfig.llmModel,
      llmApiKey: "",
    },
    onValid: (data) => {
      if (!hasUpdateAction) return;

      confirm({
        content: translate(TRANSLATION_KEY.llm.message.LLM_SAVE_CONFIRM),
        onConfirm: () => {
          updateLLMConfig(data, {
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
    testLLMConfig(undefined, {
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
        updateDefaultLLMConfig(undefined, {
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

  const handleArchiveClick = () => {
    confirm({
      content: translate(TRANSLATION_KEY.llm.message.ARCHIVE_CONFIRM),
      onConfirm: () => {
        archiveLLMConfig(undefined, {
          onSuccess: () => {
            toast({
              type: "success",
              message: translate(TRANSLATION_KEY.llm.message.ARCHIVE_SUCCESS),
            });
          },
        });
      },
    });
  };

  const handleRestoreClick = () => {
    confirm({
      content: translate(TRANSLATION_KEY.llm.message.RESTORE_CONFIRM),
      onConfirm: () => {
        restoreLLMConfig(undefined, {
          onSuccess: () => {
            toast({
              type: "success",
              message: translate(TRANSLATION_KEY.llm.message.RESTORE_SUCCESS),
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
        deleteTargetValue: llmConfig.llmModel,
      }),
      onConfirm: () => {
        deleteLLMConfig(undefined, {
          onSuccess: () => {
            toast({
              type: "success",
              message: translate(
                TRANSLATION_KEY.common.message.DELETE_SUCCESS,
                {
                  deleteTarget: TRANSLATION_KEY.llm.label.LLM_MODEL,
                  deleteTargetValue: llmConfig.llmModel,
                },
              ),
            });
          },
        });
      },
    });
  };

  const isArchived = llmConfig.dataStatus === DataStatus.DISABLED;
  const showDefaultButton = !llmConfig.isDefault;
  const testDisabledTooltip = (() => {
    if (isDirty && hasConnectionTestAction) {
      return {
        message: translate(TRANSLATION_KEY.llm.message.LLM_TEST_UNSAVED_GUIDE),
      };
    }
  })();

  return (
    <Flex direction="column" gap={3}>
      <DetailForm form={form} onEnter={handleEnter}>
        <LLMConfigFields
          isRegistered
          readonly={!hasUpdateAction || isArchived}
        />
      </DetailForm>
      {isArchived ? (
        <Flex justify="end" gap={2}>
          <Button
            type="button"
            variant="outlined"
            disabled={!hasDeleteAction}
            onClick={handleDeleteClick}
          >
            {translate(TRANSLATION_KEY.common.label.DELETE)}
          </Button>
          <Button
            type="button"
            variant="contained"
            disabled={!hasRestoreAction}
            onClick={handleRestoreClick}
          >
            {translate(TRANSLATION_KEY.llm.label.LLM_RESTORE)}
          </Button>
        </Flex>
      ) : (
        <Flex justify="between" gap={2}>
          <Flex align="center" gap={2}>
            <Button
              type="button"
              variant="outlined"
              disabled={!hasConnectionTestAction || isDirty}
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
              disabled={!hasDeleteAction || llmConfig.isDefault}
              onClick={handleDeleteClick}
            >
              {translate(TRANSLATION_KEY.common.label.DELETE)}
            </Button>
            <Button
              type="button"
              variant="outlined"
              disabled={!hasArchiveAction || llmConfig.isDefault}
              onClick={handleArchiveClick}
            >
              {translate(TRANSLATION_KEY.llm.label.LLM_ARCHIVE)}
            </Button>
            {showDefaultButton && (
              <Button
                type="button"
                variant="outlined"
                disabled={!hasSetDefaultAction}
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
      )}
    </Flex>
  );
}

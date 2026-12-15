import { DataRecord, DataStatus } from "@/models/common-model";

export interface LLMConfig extends DataRecord {
  llmKey: string;
  llmType: string;
  llmProvider: string;
  llmModel: string;
  isDefault: boolean;
}

export interface LLMConfigUpdate {
  llmKey: string;
  llmProvider: string;
  llmModel: string;
  llmApiKey: string;
  dataStatus: DataStatus;
}

export interface LLMConfigSave {
  llmKey: string;
  llmType: string;
  llmProvider: string;
  llmModel: string;
  llmApiKey: string;
  dataStatus: DataStatus;
}

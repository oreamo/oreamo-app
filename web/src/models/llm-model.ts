import { DataRecord, DataStatus } from "@/models/common-model";

export interface LLM extends DataRecord {
  llmKey: string;
  llmType: string;
  llmProvider: string;
  llmModel: string;
  isDefault: boolean;
}

export interface LLMUpdate {
  llmKey: string;
  llmProvider: string;
  llmModel: string;
  llmApiKey: string;
  dataStatus: DataStatus;
}

export interface LLMSave {
  llmKey: string;
  llmType: string;
  llmProvider: string;
  llmModel: string;
  llmApiKey: string;
  dataStatus: DataStatus;
}

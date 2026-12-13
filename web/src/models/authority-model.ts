import { DataRecord } from "@/models/common-model";

export interface Role extends DataRecord {
  roleCode: string;
  roleName: string;
  sortOrder: number;
}

export interface RoleAction {
  actionCode: string;
}

export interface RoleSearch {
  roleName?: string;
  actionCodes?: string[];
  dataStatus?: string;
}

export interface RoleInfo {
  roleCode: string;
  roleName: string;
}

export interface RoleSave {
  roleCode: string;
  roleName: string;
  sortOrder: number;
  dataStatus: string;
}

export interface RoleUpdate {
  roleCode: string;
  roleName: string;
  sortOrder: number;
  dataStatus: string;
}

export interface RoleDelete {
  roleCode: string;
}

export interface RoleOperate {
  roleSaves?: RoleSave[];
  roleUpdates?: RoleUpdate[];
  roleDeletes?: RoleDelete[];
}

export interface Action extends DataRecord {
  actionCode: string;
  actionName: string;
  actionType: string;
  actionDescription?: string;
  sortOrder: number;
}

export interface ActionInfo {
  actionCode: string;
  actionName: string;
  actionType: string;
}

export interface ActionSearch {
  roleCode?: string;
  dataStatus?: string;
}

export interface ActionSave {
  actionCode: string;
  actionName: string;
  actionType: string;
  actionDescription?: string;
  sortOrder: number;
  dataStatus: string;
}

export interface ActionUpdate {
  actionCode: string;
  actionName: string;
  actionType: string;
  actionDescription?: string;
  sortOrder: number;
  dataStatus: string;
}

export interface ActionDelete {
  actionCode: string;
}

export interface ActionOperate {
  actionSaves?: ActionSave[];
  actionUpdates?: ActionUpdate[];
  actionDeletes?: ActionDelete[];
}

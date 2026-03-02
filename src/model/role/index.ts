import { IMenuArray } from "model";
import { XhhyBaseId, XhhyPaginationRequest } from "Xhhy-common/common";

/** 角色列表入参 */
export interface IRoleListRequest extends XhhyPaginationRequest, XhhyBaseId{}

/** 角色item */
export interface IRoleItem{
  /** 公司代码 */
  companyId: string,
  /** 公司名称 */
  companyName: string,
  /** 记录ID */
  id: string,
  /** 平台ID */
  platformId: string,
  /** 平台名称 */
  platformName: string,
  /** 备注 */
  remarks: string,
  /** 角色描述 */
  roleDesc: string,
  /** 角色代码 */
  roleId: string,
  /** 角色名称 */
  roleName: string,
  /** 记录版本 */
  version: number,
  status: boolean,
  statusDesc: string,
  menuList: Array<ITreeItem>
}

export interface ITreeItem{
  children: Array<ITreeItem>
  key: string,
  level: number,
  menuCode: string,
  menuParentCode: string,
  select: boolean,
  title: string
}

/** 新增角色入参 */
export interface IAddEditRoleRequest{
  /** 公司代码(必填) */
  companyId?: string,
  /** 备注 */
  remarks?: string,
  /** 角色描述 */
  roleDesc?: string,
  /** 公司代码(必填) */
  roleName?: string,
  /** 状态(1为启用，0为禁用) */
  status: boolean,
  id?: string,
  version?: number,
  menucodeList?: Array<string>
}

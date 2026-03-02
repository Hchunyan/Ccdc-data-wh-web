/**
 * 所有接口变量都以 api开头，例如：apiGetUserInfo
 */
import { apiDelete, apiGet, apiPost, apiPut } from 'utils'
import { IAddEditRoleRequest, IRoleItem, IRoleListRequest, PaginationResponse } from 'model'
import { IdList, XhhyBaseType, XhhyResponse } from 'Xhhy-common/common'

/**
 * 获取角色列表
 * @param params
 */
export const apiRoleList = async (params: IRoleListRequest) => {
  return await apiPost<IRoleListRequest, PaginationResponse<IRoleItem>>(`/datawhapi/selectRoleList`, params)
}

/**
 * 新建角色
 * @param params
 */
export const apiAddRole = async (params: IAddEditRoleRequest) => {
  return await apiPost<IAddEditRoleRequest, XhhyResponse>(`/datawhapi/addRole`, params)
}

/**
*  修改角色
* @param params
*/
export const apiEditRole = async (params: IAddEditRoleRequest) => {
  return await apiPost<IAddEditRoleRequest, XhhyResponse>(`/datawhapi/updateRole`, params)
}

/**
* 删除角色
* @param params
*/
export const apiDeleteRole = async (params: IdList) => {
  return await apiPost<IdList, XhhyResponse>(`/datawhapi/deleteRole`, params)
}

/**
* 根据ID获取角色详情
* @param params
*/
export const apiDetails = async (params: XhhyBaseType) => {
  return await apiPost<XhhyBaseType, IRoleItem>(`/datawhapi/getRoleById`, params)
}


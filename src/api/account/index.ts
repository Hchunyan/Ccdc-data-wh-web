/**
 * 所有接口变量都以 api开头，例如：apiGetUserInfo
 */
 import { apiDelete, apiPost, apiPut } from 'utils'
 import { IAddEditAccountRequest, IAccountItem, IAccountListQuery, PaginationResponse } from 'model'
 import { IdList, XhhyResponse } from 'Xhhy-common/common'
  
  /**
   * 获取账户列表
   * @param params
   */
  export const apiAccountList = async (params: IAccountListQuery) => {
   return await apiPost<IAccountListQuery, PaginationResponse<IAccountItem>>(`/poc/user/list`, params)
  }
 
  /**
   * 新建账户
   * @param params
   */
   export const apiAddAccount = async (params: IAddEditAccountRequest) => {
     return await apiPost<IAddEditAccountRequest, XhhyResponse>(`/poc/user/add`, params)
   }

   /**
   *  修改账户
   * @param params
   */
    export const apiEditAccount = async (params: IAddEditAccountRequest) => {
      return await apiPost<IAddEditAccountRequest, XhhyResponse>(`/poc/user/update`, params)
    }
 
   /**
   * 删除账户
   * @param params
   */
    export const apiDeleteAccount = async (params: IdList) => {
     return await apiPost<IdList, XhhyResponse>(`/poc/user/delete`, params)
   }
   /**
   * 根据ID获取角色详情
   * @param params
   */
    export const apiUserDetails = async (params: IAddEditAccountRequest) => {
      return await apiPost<IAddEditAccountRequest, XhhyResponse>(`/poc/user/getById`, params)
    }
  
  
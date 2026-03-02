/**
 * 所有接口变量都以 api开头，例如：apiGetUserInfo
 */
import { apiPost } from 'utils'
import { IBannerItem, IBannerRequest, IBannerRowRequest, IOperateRequest } from 'model'
import { IdList, PaginationResponse, XhhyBaseType, XhhyResponse } from 'Xhhy-common/common'

/**
 * 获取banner列表
 * @param params
 */
export const apiBannerList = async (params: IBannerRequest) => {
  return await apiPost<IBannerRequest, PaginationResponse<IBannerItem>>(`/poc/selectBannerConfigList`, params)
}

/**
 * 新建banner
 * @param params
 */
export const apiAddBanner = async (params: IBannerRowRequest) => {
  return await apiPost<IBannerRowRequest, XhhyResponse>(`/poc/addBannerConfig`, params)
}

/**
*  修改Banner
* @param params
*/
export const apiEditBanner = async (params: IBannerRowRequest) => {
  return await apiPost<IBannerRowRequest, XhhyResponse>(`/poc/editBannerConfig`, params)
}

/**
*  拉取Banner明细
* @param params
*/
export const apiBannerDetail = async (params: XhhyBaseType) => {
  return await apiPost<XhhyBaseType, IBannerRowRequest>(`/poc/selectBannerConfigListWithEdit`, params)
}

/**
* 删除Banner
* @param params
*/
export const apiDeleteBanner = async (params: any) => {
  return await apiPost<any, XhhyResponse>(`/poc/deleteBannerConfig`, params)
}

/**
* 设为无效有效
* @param params
*/
export const apiOoperateBanner = async (params: Array<IOperateRequest>) => {
  return await apiPost<Array<IOperateRequest>, XhhyResponse>(`/poc/editBannerConfigStatus`, params)
}


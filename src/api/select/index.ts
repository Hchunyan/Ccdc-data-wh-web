/**
 * 所有接口变量都以 api开头，例如：apiGetUserInfo
 */

import { apiPost, apiGet } from 'utils'
import { UserSelectItem, XhhyBaseVO, XhhyRequest } from 'Xhhy-common/common'

/**
 * 查询数据粒度集合
 * @param params
 */
export const apiSelectDataGranularity = async (params: XhhyRequest) => {
  return await apiPost<XhhyRequest, Array<XhhyBaseVO>>(`/ccdcapp/selectDataGranularityList`, params)
}

/**
 * 查询来源渠道集合
 * @param params
 */
export const apiSelectSourceChannel = async (params: XhhyRequest) => {
  return await apiPost<XhhyRequest, Array<XhhyBaseVO>>(`/ccdcapp/selectSourceChannelList`, params)
}


/**
* 查询时间周期集合
* @param params
*/
export const apiSelectCycleTimel = async (params: XhhyRequest) => {
  return await apiPost<XhhyRequest, Array<XhhyBaseVO>>(`/ccdcapp/selectCycleTimelList`, params)
}

/**
 * 查询角色下拉框
 * @param params
 */
export const apiSelectUser = async (params: XhhyRequest) => {
  return await apiPost<XhhyRequest, Array<UserSelectItem>>(`/datawhapi/getRoleSelect`, params)
}
/**
 * 拉取全国省市区三级联动
 * @param params
 */
export const apiSelectAreaComboxList = async (params: XhhyRequest) => {
  return await apiPost<XhhyRequest, Array<UserSelectItem>>(`/poc/selectAreaComboxList`, params)
}
/**
 * 拉取行业联动下拉框
 * @param params
 */
export const apiSelectIndustryComboxList = async (params: XhhyRequest) => {
  return await apiPost<XhhyRequest, Array<UserSelectItem>>(`/poc/selectIndustryComboxList`, params)
}


/**
 * 所有接口变量都以 api开头，例如：apiGetUserInfo
 */

import { apiPost } from 'utils'
import { IMenuArray } from 'model'
import { XhhyRequest } from 'Xhhy-common/common'

/**
 * 获取科目下拉选项
 * @param params
 */
export const apiMenu = async () => {
  return await apiPost<XhhyRequest, IMenuArray>(`/eocapi/selectSysExpertUserInfoWithCompanyV1000`, {})
}

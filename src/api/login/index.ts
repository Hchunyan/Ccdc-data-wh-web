/**
 * 所有接口变量都以 api开头，例如：apiGetUserInfo
 */
import { apiPost } from 'utils'
import { ILoginRequest, ILoginResponse } from 'model'
import { XhhyRequest, XhhyResponse } from 'Xhhy-common/common'

/**
 * 获取报表列表
 * @param params
 */
export const apiLogin = async (params: ILoginRequest) => {
  // 直接使用代理路径，不需要构建完整的URL
  const endpoint = `/datawhapi/login`;

  // 打印请求路径和参数
  console.log(`请求路径: ${endpoint}`);

  // 调用 apiPost 时使用代理路径
  return await apiPost<ILoginRequest, ILoginResponse>(endpoint, params);
};
/**
 * 发送短信获取验证码
 * @param params
 */
export const apiSendSmsInfo = async (params: any) => {
  return await apiPost<any, any>(`/datawhapi/sendSmsInfo`, params)
}
/**
 * 退出登录
 * @param params
 */
export const apiLoginOut = async (params: XhhyRequest) => {
  return await apiPost<XhhyRequest, XhhyResponse>(`/datawhapi/logout`, params)
}
/**
 * 修改密码
 * @param params
 */
export const apiUpdatePassword = async (params: XhhyRequest) => {
  return await apiPost<XhhyRequest, XhhyResponse>(`/datawhapi/updatePassword`, params)
}



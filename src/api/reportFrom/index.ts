/**
 * 所有接口变量都以 api开头，例如：apiGetUserInfo
 */
import { apiPost } from 'utils'
// import { IAddReportFromRequest, IDownloadUrl, IRepConfigDetailItem, IReportDetailsRequest, IReportFormAttaListRespones, IReportFormDetailsRespones, IReportFormLogListRespones, IReportItem, IReportQuery, PaginationResponse } from 'model'
import { XhhyBaseData } from 'Xhhy-common/common'
/**
* 报表-经营概况-线索转化
* @param params
*/
export const apiStatRealTimeOverviewClue = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/statRealTimeOverviewClue`, params)
}
/**
* 报表-经营概况-客户转化
* @param params
*/
export const apiStatRealTimeOverviewCust = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/statRealTimeOverviewCust`, params)
}
/**
* 报表-经营概况-数据服务转化
* @param params
*/
export const apiStatRealTimeOverviewData = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/statRealTimeOverviewData`, params)
}
/**
* 报表-经营概况-撮合服务转化
* @param params
*/
export const apiStatRealTimeOverviewQuota = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/statRealTimeOverviewQuota`, params)
}
/**
* 报表-经营概况-收入
* @param params
*/
export const apiStatRealTimeOverviewIncome = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/statRealTimeOverviewIncome`, params)
}
/**
* 报表-客户分析-线索转化
* @param params
*/
export const apiStatCustAnalysisClue = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/statCustAnalysisClue`, params)
}
/**
* 报表-客户分析-客户转化
* @param params
*/
export const apiStatCustAnalysisCust = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/statCustAnalysisCust`, params)
}
/**
* 报表-客户分析-数据服务客户跟进
* @param params
*/
export const apiStatCustAnalysisData = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/statCustAnalysisData`, params)
}
/**
* 报表-客户分析-撮合服务客户跟进
* @param params
*/
export const apiStatCustAnalysisQuota = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/statCustAnalysisQuota`, params)
}
/**
* 报表-收入分析-收入统计
* @param params
*/
export const apiStatIncomeAnalysisIncome = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/statIncomeAnalysisIncome`, params)
}
/**
* 报表-收入分析-服务订单明细列表
* @param params
*/
export const apiSelectIncomeAnalysisOrderList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectIncomeAnalysisOrderList`, params)
}
/**
* 报表-收入分析-导出服务订单明细列表
* @param params
*/
export const apiExportIncomeAnalysisOrderList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/exportIncomeAnalysisOrderList`, params)
}
/**
* 报表-拉取统计周期下拉框
* @param params
*/
export const apiSelectStatCycleComboBox = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectStatCycleComboBox`, params)
}
/**
* 订单-拉取订单列表
* @param params
*/
export const apiSelectAdminOrderList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectAdminOrderList`, params)
}
/**
* 订单-审核订单
* @param params
*/
export const apiCheckOrder = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/checkOrder`, params)
}
/**
* 订单-新增订单
* @param params
*/
export const apiAddOrder = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/addOrder`, params)
}
/**
* 订单-编辑订单
* @param params
*/
export const apiUpdateOrder = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/updateOrder`, params)
}
/**
* 订单-取消订单
* @param params
*/
export const apiCancelOrder = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/cancelOrder`, params)
}
/**
* 订单-获取订单列表查询条件
* @param params
*/
export const apiGetOrderCondition = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/getOrderCondition`, params)
}
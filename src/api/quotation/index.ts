/**
 * 所有接口变量都以 api开头，例如：apiGetUserInfo
 */
import { apiPost } from 'utils'
// import { IAddReportFromRequest, IDownloadUrl, IRepConfigDetailItem, IReportDetailsRequest, IReportFormAttaListRespones, IReportFormDetailsRespones, IReportFormLogListRespones, IReportItem, IReportQuery, PaginationResponse } from 'model'
import { XhhyBaseData } from 'Xhhy-common/common'
/**
*  号码池-列表
* @param params
*/
export const selectNumberPoolList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectNumberPoolList`, params)
}
/**
*  号码池-导出号码池
* @param params
*/
export const exportNumberPool = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/exportNumberPool`, params)
}
/**
*  号码池-标签集合
* @param params
*/
export const selectNumberPoolCodeList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectNumberPoolCodeList`, params)
}
/**
*  企业照面及工商信息
* @param params
*/
export const apiSelectQuotaList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectMarketEnterList`, params)
}
/**
* 企业照面及工商信息 - 查询条件
* @param params
*/
export const selectEnterCondition = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectEnterCondition`, params)
}
/**
* 企业营销数据-企业线索池-拉取
* @param params
*/
export const selectMarketClueList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectMarketClueList`, params)
}
/**
* 企业营销数据-企业线索池-查询条件
* @param params
*/
export const selectEnterPoolCondition = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectEnterPoolCondition`, params)
}
/**
* 企业营销数据-企业线索池-导出
* @param params
*/
export const exportMarketClue = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/exportMarketClue`, params)
}
/**
* 询单管理-报价单管理-取消报价单
* @param params
*/
export const apiCancelQuota = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/cancelQuota`, params)
}
/**
* 企业照面及工商信息-省份
* @param params
*/
export const selectAreaTreeListapi = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectAreaTreeList`, params)
}
/**
* 企业照面及工商信息 - 导出
* @param params
*/
export const exportMarketEnter = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/exportMarketEnter`, params)
}
/**
* 询单管理-报价单管理-报价单详情
* @param params
*/
export const apiSelectQuotaDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectQuotaDetail`, params)
}
/**
* 询单管理-报价单管理-报价单审核
* @param params
*/
export const apiAuditQuota = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/auditQuota`, params)
}
/**
* 审核-商品审核
* @param params
*/
export const apiAuditGoodsAudit = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/goodsAudit/auditGoodsAudit`, params)
}
/**
* 审核-商品管理
* @param params
*/
export const apiAuditGoodsManage = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/goodsManage/auditGoodsManage`, params)
}
/**
* 会员-注册认证-会员管理-查询
* @param params
*/
export const apiSelectGoodsManageList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/goodsManage/selectGoodsManageList`, params)
}
/**
* 询单管理-询单管理-审核
* @param params
*/
export const apiAuditInquiry = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/auditInquiry`, params)
}
/**
* 询单管理-询单管理-专家用户查询
* @param params
*/
export const apiSelectExpertUserList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectExpertUserList`, params)
}
/**
* 询单管理-询单管理-询单详情
* @param params
*/
export const apiSelectInquiryDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectInquiryDetail`, params)
}
/**
* 询单管理-询单管理-询单详情
* @param params
*/
export const apiSelectInquiryList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectInquiryList`, params)
}
/**
* 询单管理-报价单管理-拉取报价单状态集合
* @param params
*/
export const apiSelectQuotaStatusList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectQuotaStatusList`, params)
}
/**
* 询单管理-询单管理-拉取询单状态集合
* @param params
*/
export const apiSelectInquiryStatusList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectInquiryStatusList`, params)
}
/**
* 询单管理-新增询单-字典管理
* @param params
*/
export const apiselectInquiryComboxList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectInquiryComboxList`, params)
}
/**
* 询单管理-采购单位下拉框
* @param params
*/
export const selectWeightComboxList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectWeightComboxList`, params)
}
/**
* 询单管理-新增询单-新增询单
* @param params
*/
export const addInquiry = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/addInquiry`, params)
}
/**
* 会员-注册认证-第三方登录-拉取第三方登录查询条件
* @param params
*/
export const apiSelectAuthConditionList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectAuthConditionList`, params)
}
/**
* 会员-注册认证-第三方登录-查询
* @param params
*/
export const apiSelectThirdLoginList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectThirdLoginList`, params)
}
/**
* 会员-注册认证-会员管理-拉取会员管理查询条件
* @param params
*/
export const apiSelectMemberConditionList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectMemberConditionList`, params)
}
/**
* 会员-注册认证-会员管理-查询
* @param params
*/
export const apiSelectMiniMemberList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectMiniMemberList`, params)
}
/**
* 拉取商品查询条件
* @param params
*/
export const apiSelectGoodsAuditList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/goodsAudit/selectGoodsAuditList`, params)
}
/**
* 拉取商品查询条件
* @param params
*/
export const apiSelectGoodsQueryCondition = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/goodsManage/selectGoodsQueryCondition`, params)
}
/**
* 会员-注册认证-会员管理-详情
* @param params
*/
export const apiSelectMiniMemberDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectMiniMemberDetail`, params)
}
/**
* 会员-注册认证-身份认证-审核
* @param params
*/
export const apiExamineIdentityAuth = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/examineIdentityAuth`, params)
}
/**
* 会员-注册认证-身份认证-拉取认证级别
* @param params
*/
export const apiSelectAuthLevelList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectAuthLevelList`, params)
}
/**
* 会员-注册认证-身份认证-详情
* @param params
*/
export const apiSelectIdentityAuthDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectIdentityAuthDetail`, params)
}
/**
* 会员-注册认证-身份认证-查询
* @param params
*/
export const apiSelectIdentityAuthList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectIdentityAuthList`, params)
}
/**
* 会员-注册认证-企业认证-审核
* @param params
*/
export const apiExamineAuthEnterprise = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/examineAuthEnterprise`, params)
}
/**
* 会员-注册认证-企业认证-详情
* @param params
*/
export const apiSelectAuthEnterpriseDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectAuthEnterpriseDetail`, params)
}
/**
* 会员-注册认证-企业认证-查询
* @param params
*/
export const apiSelectAuthEnterpriseList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectAuthEnterpriseList`, params)
}
/**
* 新增授权账号
* @param params
*/
export const apiAddAuthorizedAccount = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/store/addAuthorizedAccount`, params)
}
/**
* 编辑授权账号
* @param params
*/
export const apiEditAuthorizedAccount = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/store/editAuthorizedAccount`, params)
}
/**
* 删除授权账号
* @param params
*/
export const apiDeleteAuthorizedAccount = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/store/deleteAuthorizedAccount`, params)
}
/**
* 授权账号状态修改
* @param params
*/
export const apiUpdateAuthorizedAccountStatus = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/store/updateAuthorizedAccountStatus`, params)
}
/**
* 转移店铺管理员
* @param params
*/
export const apiTransferAdministrator = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/store/transferAdministrator`, params)
}

/**
* 拉取用户信息
* @param params
*/
export const apiSelectUserInfoComboxList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/store/selectUserInfoComboxList`, params)
}
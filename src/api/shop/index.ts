/**
 * 所有接口变量都以 api开头，例如：apiGetUserInfo
 */
import { apiPost } from 'utils'
import { XhhyBaseData } from 'Xhhy-common/common'
/**
* 商城-店铺-拉取店铺管理列表
* @param params
*/
export const apiSelectStoreManageList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/store/selectStoreManageList`, params)
}
/**
* 商城-店铺-拉取店铺入驻列表
* @param params
*/
export const apiSelectStoreSettleList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/store/selectStoreSettleList`, params)
}
/**
* 商城-店铺-店铺入驻申请
* @param params
*/
export const apiAuditStore = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/store/auditStore`, params)
}
/**
* 商城-店铺-拉取店铺详情-店铺管理
* @param params
*/
export const apiSelectStoreManageDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/store/selectStoreManageDetail`, params)
}
/**
* 商城-店铺-拉取店铺详情-店铺入驻
* @param params
*/
export const apiSelectStoreSettleDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/store/selectStoreSettleDetail`, params)
}
/**
* 商城-店铺-拉取店铺查询条件
* @param params
*/
export const apiSelectStoreQueryCondition = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/store/selectStoreQueryCondition`, params)
}
/**
* 商城-商品-分类管理-查询第一级分类列表（分页）
* @param params
*/
export const apiSelectOneLevelChainListShop = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/classify/selectOneLevelChainList`, params)
}
/**
* 商城-商品-分类管理-根据分类编号查询下一级分类列表
* @param params
*/
export const apiSelectNextLevelChainByCodeShop = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/classify/selectNextLevelChainByCode`, params)
}
/**
* 商城-商品-分类管理-添加节点
* @param params
*/
export const apiAddChainCodeShop = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/classify/addChainCode`, params)
}
/**
* 商城-商品-分类管理-添加产品
* @param params
*/
export const apiAddChainChildProduct = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/classify/addChainChildProduct`, params)
}
/**
* 商城-商品-分类管理-编辑产品
* @param params
*/
export const apiUpdateChainProduct = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/classify/updateChainProduct`, params)
}
/**
* 商城-商品-分类管理-编辑节点
* @param params
*/
export const apiUpdateChainCodeShop = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/classify/updateChainCode`, params)
}
/**
* 商城-商品-分类管理-添加子节点
* @param params
*/
export const apiAddChainChildCodeShop = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/classify/addChainChildCode`, params)
}
/**
* 商城-商品-分类管理-是否显示
* @param params
*/
export const apiIndustryDisplayShop = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/classify/industryDisplay`, params)
}
/**
* 商城-商品-分类管理-查询第一级分类列表（分页）
* @param params
*/
export const apiDeleteChainCodeShop = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/classify/deleteChainCode`, params)
}
/**
* 商城-商品-分类管理-关系结构搜索联想
* @param params
*/
export const apiSelectChainStructureeShop = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/classify/selectChainStructure`, params)
}
/**
* 商城-商品-分类管理-节点名称搜索联想
* @param params
*/
export const apiSelectChainCodeName = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/classify/selectChainCodeName`, params)
}
/**
* 商城-店铺-店铺营销设置-拉取店铺营销设置查询条件
* @param params
*/
export const apiSelectStoreMarketingQueryCondition = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectStoreMarketingQueryCondition`, params)
}
/**
* 商城-店铺-店铺营销设置-拉取店铺营销设置列表
* @param params
*/
export const apiSelelctStoreMarketingList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selelctStoreMarketingList`, params)
}
/**
* 商城-店铺-店铺营销设置-拉取店铺营销设置详情
* @param params
*/
export const apiSelelctStoreMarketingDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selelctStoreMarketingDetail`, params)
}
/**
* 商城-店铺-店铺营销设置-编辑店铺营销设置
* @param params
*/
export const apiEditStoreMarketing = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/editStoreMarketing`, params)
}
/**
* 商城-店铺-店铺营销设置-修改店铺营销状态
* @param params
*/
export const apiEditStoreMarketingStatus = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/editStoreMarketingStatus`, params)
}
/**
* 商城-营销-拉取首页广告位列表
* @param params
*/
export const apiSelectHomeAdvertisementList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectHomeAdvertisementList`, params)
}
/**
* 商城-营销-新增首页广告位
* @param params
*/
export const apiAddHomeAdvertisement = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/addHomeAdvertisement`, params)
}
/**
* 商城-营销-编辑首页广告位
* @param params
*/
export const apiEditHomeAdvertisement = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/editHomeAdvertisement`, params)
}
/**
* 商城-店铺-推广位置下拉框
* @param params
*/
export const apiSelectPromotionLocationComboxList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectPromotionLocationComboxList`, params)
}
/**
* 商城-营销-拉取搜索关键词管理列表
* @param params
*/
export const apiSelectQueryKeywordList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectQueryKeywordList`, params)
}
/**
* 商城-营销-新增关键词配置
* @param params
*/
export const apiAddKeyword = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/addKeyword`, params)
}
/**
* 商城-营销-编辑关键词配置
* @param params
*/
export const apiEditQueryKeyword = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/editQueryKeyword`, params)
}
/**
* 商城-营销-拉取店铺下拉框
* @param params
*/
export const apiSelectStoreComboxList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectStoreComboxList`, params)
}
/**
* 商城-营销-拉取店铺商品下拉框
* @param params
*/
export const apiSelectStoreProductComboxList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectStoreProductComboxList`, params)
}
/**
* 商城-营销-拉取店铺商品Sku下拉框
* @param params
*/
export const apiSelectStoreProductSkuComboxList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectStoreProductSkuComboxList`, params)
}
/**
* 商城-营销-根据店铺权益获取生效时间
* @param params
*/
export const apiSelectVaileTimeByStoreEquity = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectVaileTimeByStoreEquity`, params)
}
/**
* 商城-店铺-店铺营销设置-拉取店铺营销套餐默认值
* @param params
*/
export const apiSelectStoreMarketingDefaultValue = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectStoreMarketingDefaultValue`, params)
}
/**
 * 所有接口变量都以 api开头，例如：apiGetUserInfo
 */
import { apiPost } from 'utils'
// import { IAddReportFromRequest, IDownloadUrl, IRepConfigDetailItem, IReportDetailsRequest, IReportFormAttaListRespones, IReportFormDetailsRespones, IReportFormLogListRespones, IReportItem, IReportQuery, PaginationResponse } from 'model'
import { XhhyBaseData } from 'Xhhy-common/common'
/**
* 芯化智数-团队管理-拉取团队列表
* @param params
*/
export const apiSelectTeamList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectTeamList`, params)
}
/**
* 芯化智数-团队管理-新增团队
* @param params
*/
export const apiAddTeam = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/addTeam`, params)
}
/**
* 芯化智数-团队管理-编辑团队
* @param params
*/
export const apiUpdateTeam = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/updateTeam`, params)
}
/**
* 芯化智数-团队管理-团队详情
* @param params
*/
export const apiSelectTeamDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectTeamDetail`, params)
}
/**
* 芯化智数-成员管理-拉取成员列表
* @param params
*/
export const apiSelectMemberList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectMemberList`, params)
}
/**
* 芯化智数-成员管理-新增成员
* @param params
*/
export const apiAddMember = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/addMember`, params)
}
/**
* 芯化智数-成员管理-编辑成员
* @param params
*/
export const apiUpdateMember = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/updateMember`, params)
}
/**
* 芯化智数-成员管理-启用成员
* @param params
*/
export const apiEnableMember = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/enableMember`, params)
}
/**
* 芯化智数-成员管理-编辑成员
* @param params
*/
export const apiDisableMember = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/disableMember`, params)
}
/**
* 芯化智数-成员管理-启用成员
* @param params
*/
export const apiSelectMemberDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectMemberDetail`, params)
}
/**
* 芯化智数-成员管理-拉取团队下拉框
* @param params
*/
export const apiSelectMemberComboBox = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectMemberComboBox`, params)
}
/**
* 拉取订单详情
* @param params
*/
export const apiSelectAdminOrderDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectAdminOrderDetail`, params)
}
/**
* 拉供取购买商品列表
* @param params
*/
export const apiSelectGoodsList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectGoodsList`, params)
}
/**
* 拉取订单可选择产品
* @param params
*/
export const apiSelectOrderProductList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectOrderProductList`, params)
}
/**
* 通过手机号拉取成员信息
* @param params
*/
export const apiGetMemberInfo = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/getMemberInfo`, params)
}
/**
* 编辑订单
* @param params
*/
// export const apiUpdateOrder = async (params: XhhyBaseData) => {
//   return await apiPost<XhhyBaseData, any>(`/poc/updateOrder`, params)
// }
/**
* 芯化智数-成员管理-拉取专属链接列表
* @param params
*/
export const apiSelectLinkList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectLinkList`, params)
}
/**
* 新增专属链接
* @param params
*/
export const apiAddLink = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/addLink`, params)
}
/**
* /删除专属链接
* @param params
*/
export const apiDeleteLink = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/deleteLink`, params)
}
/**
* 编辑专属链接
* @param params
*/
export const apiUpdateLink = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/updateLink`, params)
}
/**
* 芯化智数-产业链-产业链图谱-查询第一级分类列表（分页）
* @param params
*/
export const apiSelectOneLevelChainList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectOneLevelChainList`, params)
}
/**
* 芯化智数-产业链-产业链图谱-根据分类编号查询下一级分类列表
* @param params
*/
export const apiSelectNextLevelChainByCode = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectNextLevelChainByCode`, params)
}
/**
* 芯化智数-产业链-产业链图谱-是否显示
* @param params
*/
export const apiIndustryDisplay = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/industryDisplay`, params)
}
/**
* 芯化智数-产业链-产业链图谱-导出（产业链图谱）
* @param params
*/
export const apiIndustryExport = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/industryExport`, params)
}
/**
* 芯化智数-产业链-产业链图谱-删除节点
* @param params
*/
export const apiDeleteChainCode = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/deleteChainCode`, params)
}
/**
* 芯化智数-产业链-产业链图谱-批量导入（产业链图谱）
* @param params
*/
export const apiIndustryUpload = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/industryUpload`, params)
}
/**
* 芯化智数-产业链-产业链图谱-批量导入模板下载（产业链图谱）
* @param params
*/
export const apiDownLoadIndustryTemplate = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/downLoadIndustryTemplate`, params)
}
/**
* 芯化智数-产业链-产业链图谱-产业链图谱关系结构搜索联想
* @param params
*/
export const apiSelectChainStructure = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectChainStructure`, params)
}
/**
* 芯化智数-产业链-产业链图谱-产业链图谱节点名称搜索联想
* @param params
*/
// export const apiSelectChainCodeName = async (params: XhhyBaseData) => {
//   return await apiPost<XhhyBaseData, any>(`/poc/selectChainCodeName`, params)
// }
/**
* 芯化智数-产业链-产业链图谱-添加节点
* @param params
*/
export const apiAddChainCode = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/addChainCode`, params)
}
/**
* 芯化智数-产业链-产业链图谱-编辑节点
* @param params
*/
export const apiUpdateChainCode = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/updateChainCode`, params)
}
/**
* 芯化智数-产业链-产业链图谱-添加子节点
* @param params
*/
export const apiAddChainChildCode = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/addChainChildCode`, params)
}
/**
* 芯化智数-产业链-产业链图谱-添加子节点
* @param params
*/
export const apiSelectChainTree = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectChainTree`, params)
}
/**
* 芯化智数-产业链-产业链图谱-拉取导入记录列表
* @param params
*/
export const apiSelectImportRecordList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectImportRecordList`, params)
}
/**
* 芯化智数-产业链-产品上下游-批量导入（产品上下游）
* @param params
*/
export const apiProductStreamUpload = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/productStreamUpload`, params)
}
/**
* 芯化智数-产业链-产品上下游-批量导入模板下载（产品上下游）
* @param params
*/
export const apiDownLoadProductStreamTemplate = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/downLoadProductStreamTemplate`, params)
}
/**
* 芯化智数-产业链-产品上下游-拉取产品上下游列表
* @param params
*/
export const apiSelectProductStreamList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectEncyclopediaList`, params)
}
/**
* 芯化智数-产业链-产品上下游-详情
* @param params
*/
export const selectEncyclopediaDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectEncyclopediaDetail`, params)
}
/**
* 芯化智数- 百科- 合成路线
* @param params
*/
export const selectSynthesisRouteList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectSynthesisRouteList`, params)
}

/**
* 芯化智数-产业链-产品上下游-导出（产品上下游）
* @param params
*/
export const apiProductStreamExport = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/productStreamExport`, params)
}
/**
* 芯化智数-产业链-产品上下游-删除产品信息
* @param params
*/
export const apiDeleteProduct = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/deleteProduct`, params)
}
/**
* 芯化智数-产业链-产品上下游-拉取产品上下游详情（基本信息、规格明细）
* @param params
*/
export const apiSelectProductStreamDetailBasic = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectProductStreamDetailBasic`, params)
}
/**
* 拉取商品详情
* @param params
*/
export const apiSelectGoodsDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/goodsManage/selectGoodsDetail`, params)
}
/**
* 芯化智数-产业链-产品上下游-拉取产品上下游详情（产品上下游）
* @param params
*/
export const apiSelectProductStreamDetailList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectProductStreamDetailList`, params)
}
/**
* 芯化智数-产业链-产品上下游-引用百科信息(精确搜索百科产品信息)
* @param params
*/
export const apiSearchEncyData = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/searchEncyData`, params)
}
/**
* 芯化智数-产业链-产品上下游-新增产品信息
* @param params
*/
export const apiAddProduct = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/addProduct`, params)
}
/**
* 芯化智数-产业链-产品上下游-添加上游产品搜索联想
* @param params
*/
export const apiSelectUpProductList = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/selectUpProductList`, params)
}
/**
* 芯化智数-产业链-产品上下游-更新产品信息
* @param params
*/
export const apiUpdateProduct = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/updateProduct`, params)
}
/**
* 芯化智数-产业链-产品上下游-是否显示（产品上下游）
* @param params
*/
export const apiProductStreamDisplay = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/productStreamDisplay`, params)
}
/**
* 芯化智数-产业链-产品上下游-添加上游
* @param params
*/
export const apiAddUpDownProduct = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/addUpDownProduct`, params)
}
/**
* 芯化智数-产业链-产品上下游-编辑上游
* @param params
*/
export const apiUpdateUpDownProduct = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/updateUpDownProduct`, params)
}
/**
* 芯化智数-产业链-产品上下游-删除上游
* @param params
*/
export const apiDeleteUpDownProduct = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/datawhapi/deleteUpDownProduct`, params)
}
/**
* 芯化智数-产业链-产品上下游-拉取规格明细
* @param params
*/
export const apiSelectSpecDetail = async (params: XhhyBaseData) => {
  return await apiPost<XhhyBaseData, any>(`/poc/selectSpecDetail`, params)
}

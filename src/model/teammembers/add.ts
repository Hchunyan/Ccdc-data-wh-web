/** 新建报表入参 */
export interface IAddTeammembersRequest {
  /** 数据开始时间 */
  dataBeginDate: string,
  /** 数据结束时间 */
  dataEndDate: string,
  /** 数据粒度 */
  dataGranularity: string,
  /** 是否至最新数据 */
  dataNewFlag: string,
  /** 时间周期 */
  dateCycle: string,
  /** 数据开始时间 */
  repConfigDetailList: Array<ITeammembersRepConfigDetailItem>,
  /** 报表名称 */
  reportName: string,
  /** 来源渠道 */
  sourceChannel: string,
  /** 更新方式 */
  updateMode: string

}

/** 选择指标item */
export interface ITeammembersRepConfigDetailItem {
  /** 指标名称 */
  targetName: string,
  /** 指标编号 */
  targetNo: string
}
/** 新增编辑账户入参 */
export interface IAddEditTeammembersRequest {
  userVO?: any
  memberId?: string
  storeId?: string
  teamUserId?: any
  teamId?: any
  auditResult?: string
  auditRemarks?: any
  cities?: string,
  // 详细地址
  address?: string,
  // 市
  city?: string,
  // 企业名称
  custEnterName: string,
  // 区
  district?: string,
  // 邮箱
  email?: string,
  // 行业1
  industry1?: string,
  // 行业2级数组
  industry2List?: any,
  // 行业3
  industry3?: string,
  // 联系人
  memberName: string,
  // mobile
  mobile: string,
  // 简介
  profiles?: string,
  // 省
  province?: string,
  // 团队名称
  teamName: string,
  // 记录ID
  id?: string,
  importFileName?: string,
  attaUrl?: string
}
/** 新增团队item出参 */
export interface ITeammembersItem {
  totalPromoteNum: any
  plateStatus: any
  sourceId: any
  plateType: any
  plateName: any
  operateEnableStatus: string
  nodeFlag: string
  classifyLevel: number
  parentCode?: string,
  rightNum: number
  leftNum: any,
  createdPerson: any
  channel: any
  linkName: any
  originalLink: any
  associateObject: any
  orderState: any
  totalAmount: any
  cities?: string,
  address?: string,
  city?: string,
  custEnterName?: string,
  district?: string,
  email?: string,
  industry?: string,
  industry1?: string,
  industry2List?: any,
  industry3?: string,
  memberName?: string,
  mobile?: string,
  profiles?: string,
  province?: string,
  teamName: string,
  id?: string,
  teamId?: string,
  createdTime?: string,
  lastUpdateTime?: string,
  enableState?: string,
  memberId?: string,
  activeState?: string,
}
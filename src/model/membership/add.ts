/** 新建报表入参 */
export interface IAddMembershipRequest {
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
  repConfigDetailList: Array<IMembershipConfigDetailItem>,
  /** 报表名称 */
  reportName: string,
  /** 来源渠道 */
  sourceChannel: string,
  /** 更新方式 */
  updateMode: string

}

/** 选择指标item */
export interface IMembershipConfigDetailItem {
  /** 指标名称 */
  targetName: string,
  /** 指标编号 */
  targetNo: string
}
/** 新增编辑账户入参 */
export interface IAddMembershipRequest {
  cities?: string
  address?: string,
  city?: string,
  custEnterName
  district?: string,
  email?: string,
  industry1?: string,
  industry2List?: any,
  industry3?: string,
  memberName: string,
  mobile: string,
  profiles?: string,
  province?: string,
  teamName: string,
  id?: string,
}
/** 报表明细 */
export interface ITeammembersDetailsRespones {
  /** 报表名称 */
  reportName: string,
  /** 更新周期 */
  updateCycle: string,
  /** 来源渠道 */
  sourceChannel: string,
  /** 数据开始日期 */
  dataBeginDate: string,
  /** 数据时长 */
  dataLength: string,
  /** 已选指标 */
  targetNameList: string,
  /** 时间周期 */
  dateCycle: string,
  /** 数据粒度 */
  dataGranularity: string,
  /** 创建日期 */
  createdOn: string,
  /** 数据结束日期 */
  dataEndDate: string
  updateMode: string

}
/** 附件信息 */
export interface ITeammembersAttaListRespones {
  /** 操作 */
  operate: string,
  /** 附件名称 */
  attaName: string,
  /** 更新时间 */
  updateTime: string,
  id: string
}
/** 操作记录 */
export interface ITeammembersLogListRespones {
  /** 操作人 */
  operatePerson: string,
  /** 操作 */
  operateType: string,
  /** 操作内容 */
  operateDesc: string,
  /** 操作时间 */
  operateDate: string,
  id: string
}

export interface ITeammembersDetailsRequest {
  masterId: string
}

export interface ITeammembersDownloadUrl {
  downloadUrl: string
}

/** 报表列表查询接口入参 */
export interface IReportQuery {
  /** 数据粒度 */
  dataGranularity?: string,
  /** 时间周期 */
  dateCycle?: string,
  /** 记录ID */
  id?: string,
  /** 报表名称 */
  reportName?: string,
  statCycle?: string,
  rangePicker?: string,
}

/** 报表列表item出参 */
export interface IReportItem {
  failCount: number
  orderState: string
  enableState: string
  lastName: string
  /** 报表名称 */
  reportName: string,
  /** 数据开始日期 */
  dataBeginDate: string,
  /** 报表更新时间 */
  updateTime: string,
  /** 记录ID */
  id: string,
  /** 数据粒度 */
  dataGranularity: string,
  /** 数据时长 */
  dataLength: string,
  /** 数据结束日期 */
  dataEndDate: string,
  updateMode: string,
  dateCycleDesc: string
}

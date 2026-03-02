/** 新建报表入参 */
export interface IAddReportFromRequest{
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
	repConfigDetailList: Array<IRepConfigDetailItem>,
  /** 报表名称 */
	reportName: string,
  /** 来源渠道 */
	sourceChannel: string,
  /** 更新方式 */
	updateMode: string

}

/** 选择指标item */
export interface IRepConfigDetailItem{
  /** 指标名称 */
  targetName: string,
  /** 指标编号 */
  targetNo: string
} 

/** banner资源列表入参 */
export interface IBannerRequest {
  /** Banner ID */
  bannerId?: string,
  /** 标题 */
  masterTitle?: string,
  /** 当前页 */
  pageNumber?: number,
  /** 每页记录数 */
  pageSize?: number,
  /** 状态(已引用/有效/无效) */
  status?: string,
}

/** banner资源列表item */
export interface IBannerItem {
  bannerStatus: string
  bannerContentList: string,
  bannerJumpUrl: string,
  addDate: string,
  bannerId: string,
  validBeginTime?: any,
  validEndTime?: any,
  contentUrlList: Array<string>,
  id: string,
  masterTitle: string,
  status: string,
  updateDate: string,
  version: number
}

/** banner设为有效无效入参 */
export interface IOperateRequest {
  /** 记录ID */
  idList: any,
  /** 状态(有效/无效) */
  bannerStatus: string,
  /** 记录版本 */
  version: number
}
/** 新增banner入参 */
export interface IBannerRowRequest {
  bannerTitle: any
  bannerStatus: any
  bannerContentList: any
  /** 内容列表 */
  detailList: Array<IDetailItem>,
  /** 记录ID */
  id?: string,
  /** 状态(有效/无效) */
  status?: string,
  /** 记录版本 */
  version?: number,
  /** 标题 */
  masterTitle?: string,
  jumpUrl?: string
}
/** 内容列表 */
export interface IDetailItem {
  bannerDesc?: string,
  bannerJumpUrl?: string,
  bannerUrl?: string,
  /** 描述 */
  depict?: string,
  /** 标题 */
  detailTitle: string,
  /** 记录ID */
  id?: string,
  /** 图片URL */
  picUrl?: string,
  /** 状态(隐藏/正常) */
  status?: string,
  bannerStatus?: string,
  /** 记录版本 */
  version?: number,
  /** 权重 */
  bannerWeight?: number,
  weight?: number,
  validBeginTime?: any,
  validEndTime?: any,
  jumpUrl?: string
}

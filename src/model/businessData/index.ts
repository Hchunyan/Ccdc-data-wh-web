import { IMenuArray } from "model";

/** 用户行为实时动态入参 */
export interface IUserBehaviorRequest{}

/** 用户行为实时动态出参 */
export interface IUserBehaviorResponse{}
/** 拉取各省用户行为数量分布入参 */
export interface IQuantityDistributionRequest{}

/** 拉取各省用户行为数量分布出参 */
export interface IQuantityDistributionResponse{}
/** 拉取本周用户行为分析入参 */
export interface IUserBehaviorAnalysisRequest{}

/** 拉取本周用户行为分析出参 */
export interface IUserBehaviorAnalysisResponse{
  length: number;
}
/** 拉取本周商品关注度排名入参 */
export interface IUserAttentionRequest{}

/** 拉取本周商品关注度排名出参 */
export interface IUserAttentionResponse{
  y2List: any;
  forEach(arg0: (item: any, i: any) => void): unknown;
  firstIndustry: any;
  tradeList: any;
  percentList: any;
  orderList: any;
  allGmvList: any;
  monthGmvList: any;
  allCustList: any;
  thirdIndustry: any;
  addCustList: any;
  xlist: any;
  ylist:any;
  map(arg0: (item: any) => any): any;
  length: any;
}
/** 拉取商品热度入参 */
export interface ICommodityHeatRequest{}
/** 拉取商品热度出参 */
export interface ICommodityHeatResponse{
  xlist: any;
  ylist: any
}
/** 拉取本月采购需求偏好入参 */
export interface IDemandPreferenceRequest{}

/** 拉取本月采购需求偏好出参 */
export interface IDemandPreferenceResponse{
  length: number;
}
/** 拉取本月采购地域密度排序(省)入参 */
export interface IGeographicallyIntensiveRequest{}

/** 拉取本月采购地域密度排序(省)出参 */
export interface IGeographicallyIntensiveResponse{
  xlist: any;
  ylist: any;
  length: number;
}
/** 拉取本月强势供应入参 */
export interface IStrongSupplyRequest{}

/** 拉取本月强势供应出参 */
export interface IStrongSupplyResponse{
  xlist: any;
  ylist: any;
  length: number;
}
/** 周涨幅榜入参 */
export interface IWeeklyIncreaseRequest{}

/** 周涨幅榜出参 */
export interface IWeeklyIncreaseResponse{

}
/** 今日参考价入参 */
export interface IReferencePriceRequest{}

/** 今日参考价出参 */
export interface IReferencePriceResponse{

}
/** 今日参考价底部入参 */
export interface IReferencePriceBottomRequest{}

/** 今日参考价底部出参 */
export interface IReferencePriceBottomResponse{

}
/** 明日价格预测入参 */
export interface IPriceForecastRequest{}

/** 明日价格预测出参 */
export interface IPriceForecastResponse{

}
export interface IUserResponse {
  enterTotal:string | number | undefined//平台企业总数量
  gmvTotal:string | number | undefined //平台GMV总量
  tradeTotal:string | number | undefined//平台交易额总量
}

// /**
//  * 登录返回用户信息
//  */
// export interface IUserInfo{
//   mobile?: string;
//   loginTimes?: string;
//   headUrl?: string;
//   lastLoginDate?: string;
//   userId?: string;
//   addDate?: string;
//   version?: string;
//   token?: string;
//   realName: string;
//   roleName?: string;
//   id?: string;
//   position?: string;
//   email?: string;
//   status?: string;
//   roleId?:string
// }

// /**
//  * 登陆返回公司item
//  */
// export interface ICompanyItem{
//   companyId: string;
//   companyName: string;
//   defaultCompany: string;
// }
// /**
//  * 登录返回公司列表
//  */
// export interface ICompanyArray extends Array<ICompanyItem> {}

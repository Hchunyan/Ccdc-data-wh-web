/**
 * 所有接口变量都以 api开头，例如：apiGetUserInfo
 */
 import { apiPost } from 'utils'
 import { 
  IUserBehaviorRequest, 
  IUserBehaviorResponse,
  IUserBehaviorAnalysisRequest,
  IUserBehaviorAnalysisResponse, 
  IUserAttentionRequest, 
  IUserAttentionResponse,
  ICommodityHeatRequest,
  ICommodityHeatResponse,
  IDemandPreferenceRequest,
  IDemandPreferenceResponse,
  IGeographicallyIntensiveRequest,
  IGeographicallyIntensiveResponse,
  IStrongSupplyRequest,
  IStrongSupplyResponse,
  IWeeklyIncreaseRequest,
  IWeeklyIncreaseResponse,
  IReferencePriceRequest,
  IReferencePriceResponse,
  IPriceForecastRequest,
  IPriceForecastResponse,
  IQuantityDistributionRequest,
  IQuantityDistributionResponse,
  IReferencePriceBottomRequest,
  IReferencePriceBottomResponse,
  IUserResponse
} from 'model'
import { XhhyRequest, XhhyResponse } from 'Xhhy-common/common'

  /**
   * 拉取用户实时行为
   * @param params
   */
  export const apiUserBehavior = async (params: IUserBehaviorRequest) => {
   return await apiPost<IUserBehaviorRequest, IUserBehaviorResponse>(`/ccdcapp/dataveiw011`, params)
  }
    /**
   * 拉取各省用户行为数量分布
   * @param params
   */
     export const apiQuantityDistribution = async (params: IQuantityDistributionRequest) => {
      return await apiPost<IQuantityDistributionRequest, IQuantityDistributionResponse>(`/ccdcapp/dataveiw036`, params)
     }
  
  /**
   * 本周用户行为分析
   * @param params
   */
  export const apiUserBehaviorAnalysis = async (params: IUserBehaviorAnalysisRequest) => {
  return await apiPost<IUserBehaviorAnalysisRequest, IUserBehaviorAnalysisResponse>(`/ccdcapp/dataveiw012`, params)
  }
  /**
   * 本周用户行为分析
   * @param params
   */
  export const apiUserAttention = async (params: IUserAttentionRequest) => {
  return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw013`, params)
  }
    /**
   * 拉取商品热度
   * 
   * @param params
   */
  export const apiCommodityHeat = async (params: ICommodityHeatRequest) => {
  return await apiPost<ICommodityHeatRequest, ICommodityHeatResponse>(`/ccdcapp/dataveiw017`, params)
  }
  /**
 * 拉取本月采购需求偏好
 * @param params
 */
  export const apiDemandPreference = async (params: IDemandPreferenceRequest) => {
  return await apiPost<IDemandPreferenceRequest, IDemandPreferenceResponse>(`/ccdcapp/dataveiw018`, params)
  }
  /**
 * 拉取本月采购地域密度排序(省)
 * @param params
 */
  export const apiGeographicallyIntensive = async (params: IGeographicallyIntensiveRequest) => {
  return await apiPost<IGeographicallyIntensiveRequest, IGeographicallyIntensiveResponse>(`/ccdcapp/dataveiw019`, params)
  }
    /**
 * 拉取本月强势供应
 * @param params
 */
  export const apiStrongSupply = async (params: IStrongSupplyRequest) => {
  return await apiPost<IStrongSupplyRequest, IStrongSupplyResponse>(`/ccdcapp/dataveiw020`, params)
  }
  
  /**
 * 周涨幅榜
 * @param params
 */
  export const apiWeeklyIncrease = async (params: IWeeklyIncreaseRequest) => {
  return await apiPost<IWeeklyIncreaseRequest, IWeeklyIncreaseResponse>(`/ccdcapp/dataveiw021`, params)
  }
  /**
 * 明日价格预测
 * @param params
 */
  export const apiReferencePrice = async (params: IReferencePriceRequest) => {
  return await apiPost<IReferencePriceRequest, IReferencePriceResponse>(`/ccdcapp/dataveiw024`, params)
  }
    /**
 * 今日参考价底部
 * @param params
 */
  export const apiPriceForecast = async (params: IPriceForecastRequest) => {
  return await apiPost<IPriceForecastRequest, IPriceForecastResponse>(`/ccdcapp/dataveiw022`, params)
  }
    /**
   * 拉取商品交易额排行榜top10
   * 没有定义入参和出参
   * @param params
   */
  export const apiDataveiw025 = async (params: IUserAttentionRequest) => {
  return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw025`, params)
  }
  /**
   * 拉取商品订单数排行榜top10
   * 没有定义入参和出参
   * @param params
   */
  export const apiDataveiw026 = async (params: ICommodityHeatRequest) => {
  return await apiPost<ICommodityHeatRequest, ICommodityHeatResponse>(`/ccdcapp/dataveiw026`, params)
  }
    /**
   * 拉取订单区域分布
   * 没有定义入参和出参
   * @param params
   */
  export const apiDataveiw027 = async (params: IUserAttentionRequest) => {
  return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw027`, params)
  }
  /**
 * 拉取最新合作客户
 * 没有定义入参和出参
 * @param params
 */
  export const apiDataveiw033 = async (params: IUserAttentionRequest) => {
  return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw033`, params)
  }
  /**
   * 拉取各产线知名单位
   * 没有定义入参和出参
   * @param params
   */
   export const apiDataveiw034 = async (params: IUserAttentionRequest) => {
    return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw034`, params)
   }
     /**
   * 拉取荣誉榜
   * 没有定义入参和出参
   * @param params
   */
    export const apiDataveiw035 = async (params: IUserAttentionRequest) => {
      return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw035`, params)
    }
     /**
   * 芯化和云-客户分布
   * 没有定义入参和出参
   * @param params
   */
    export const apiDataveiw001 = async (params: IUserAttentionRequest) => {
      return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw001`, params)
    }
    /**
   * 拉取平台核心数据(客户、GMV、交易额累计数量)
   * 没有定义入参和出参
   * @param params
   */
    export const apiDataveiw002 = async (params: IUserAttentionRequest) => {
      return await apiPost<IUserAttentionRequest, IUserResponse>(`/ccdcapp/dataveiw002`, params)
    }
    /**
   * 拉取订单分布
   * 没有定义入参和出参
   * @param params
   */
    export const apiDataveiw003 = async (params: IUserAttentionRequest) => {
      return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw003`, params)
    }
     /**
   * 月度客户数
   * 没有定义入参和出参
   * @param params
   */
    export const apiDataveiw004 = async (params: IUserAttentionRequest) => {
      return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw004`, params)
    }
    /**
   * 拉取平台月度GMV曲线
   * 没有定义入参和出参
   * @param params
   */
    export const apiDataveiw005 = async (params: IUserAttentionRequest) => {
      return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw005`, params)
    }
    /**
   * 拉取半年度订单数
   * 没有定义入参和出参
   * @param params
   */
  export const apiDataveiw006 = async (params: IUserAttentionRequest) => {
  return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw006`, params)
  }
    /**
   * 拉取半年度订单额
   * 没有定义入参和出参
   * @param params
   */
    export const apiDataveiw007 = async (params: IUserAttentionRequest) => {
      return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw007`, params)
    }
    /**
   * 拉取平台累计交易额增长曲线
   * 没有定义入参和出参
   * @param params
   */
     export const apiDataveiw031 = async (params: IUserAttentionRequest) => {
      return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw031`, params)
    }
    /**
   * 拉取年/月/日度累计交易额
   * 没有定义入参和出参
   * @param params
   */
     export const apiDataveiw032 = async (params: IUserAttentionRequest) => {
      return await apiPost<IUserAttentionRequest, IUserAttentionResponse>(`/ccdcapp/dataveiw032`, params)
    }
  
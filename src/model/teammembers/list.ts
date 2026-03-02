import { ReactNode } from "react"

/** 报表列表查询接口入参 */
export interface ITeammembersReportQuery {
  //企业名称
  custEnterName?: string,
  //创建结束时间
  endTime?: string,
  //联系人
  memberName?: string,
  //手机号
  mobile?: string,
  //创建开始时间
  startTime?: string,
  //团队名称
  teamName?: string,
  //选择时间
  rangePicker?: string,
  //每页记录数
  pageSize?: number,
  //当前页
  pageNumber?: number
}

/** 报表列表item出参 */
export interface ITeammembersReportItem {
  supplierName: string
  channel: string
  createdPerson: string
  attachUrl: string
  payMethod: ReactNode
  chargeTime: ReactNode
  orderTime: ReactNode
  totalAmount: ReactNode
  orderSource: ReactNode
  standardPrice: ReactNode
  quantity: ReactNode
  packageName: ReactNode
  serverState: ReactNode
  memberId: ReactNode
  deliveryPerson: ReactNode
  deliveryMobile: ReactNode
  equityProduct: ReactNode
  duration: ReactNode
  serverEndTime: ReactNode
  serverBeginTime: ReactNode
  customerName: ReactNode
  supplierContactMobile: ReactNode
  orderState: ReactNode
  orderNo: ReactNode
  lastUpdateTime: ReactNode
  createdTime: ReactNode
  cities?: string
  address?: string,
  city?: string,
  custEnterName?: string,
  district?: string,
  email?: string,
  industry: string,
  industry1?: string,
  industry2?: string,
  industry2List?: any,
  industry3?: string,
  memberName: string,
  mobile: string,
  profiles?: string,
  province?: string,
  teamName?: string,
  id?: string,
  teamId?: string,
}

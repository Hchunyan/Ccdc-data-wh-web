import { ReactNode } from "react"

/** 报表列表查询接口入参 */
export interface IQuotationReportQuery {
  // 联系电话
  contactMobile?: string,
  // 创建人
  createdBy?: string,
  // 创建时间起
  createdDateBegin?: string,
  // 创建时间止
  createdDateEnd?: string,
  // 数据来源
  dataSource?: string,
  // 询单公司/单位
  inquiryCompany?: string,
  // 询单编号
  inquiryNo?: string,
  // 当前页
  pageNumber?: number,
  // 每页记录数
  pageSize?: number,
  // 支付状态(8000待付保证金/8010待付服务费/8020已付服务费)
  payStatus?: string,
  // 商品名称
  productName?: string,
  // 报价单编号
  quotaNo?: string,
  // 报价单状态
  quotaStatus?: string,
}

/** 报表列表item出参 */
export interface IQuotationReportItem {
  companyEmail: string
  TransferId: string
  accountPermissions: any
  addState: string
  storeId: string
  contactEmail: string
  authLevelDesc: string
  idCardEndDate: string
  idCardBeginDate: string
  idCardNo: string
  backIdCard: string
  handlerFrontIdCard: string
  applyDate: string
  auditStatus: string
  submitDate: string
  vipAuthStatus: string
  memberId: string
  vipFlag: string
  registerDate: string
  lastLoginDate: string
  lastLogIp: string
  actualFollow: string
  businessPicture: string
  taxNumber: string
  businessAddress: string
  detailAddress: string
  businessScope: string
  bizValidDateBegin: string
  bizValidDateEnd: string
  legalName: string
  legalAddress: string
  frontIdCard: string
  handlerBackIdCard: string
  authorizationLetter: string
  handlerName: string
  handlerIdCard: string
  handlerAddress: string
  handlerCardBeginDate: string
  handlerCardEndDate: string
  totalIntegral: string
  usableIntegral: string
  lockIntegral: string
  accountBalance: string
  bankCardNumber: string
  issuerName: string
  address: string
  legalCardEndDate: string
  legalCardBeginDate: string
  legalIdCard: string
  productKeyword: string
  legalBackIdCard: string
  legalFrontIdCard: string
  businessCard: string
  realName: string
  enterpriseName: string
  authLevel: string
  nickName: any
  mobile: any
  memberName: any
  email: any
  productNameDetail: any
  detailsData: string
  companyName: any
  userId: any
  teamUserId: any
  teamId: any
  followPersonId: any
  auditResult: any
  auditRemarks: any
  contactMobile?: string, //联系电话
  contactName?: string,//联系人姓名
  createdBy?: string,//记录创建者
  dataSource?: string,//数据来源
  followPersonName?: string,//跟进人姓名
  goodsPrice: number,//商品价格
  id?: string,//记录ID
  inquiryNo?: string,//询单编号
  payStatus?: string,//支付状态(8000待付保证金/8010待付服务费/8020已付服务费)
  payStatusDesc?: string,//支付状态描述
  productName?: string,//产品名称
  quotaDate?: string,//报价时间
  quotaEndDate?: string,//报价截止日期
  quotaNo?: string,//报价单编号
  quotaStatus?: string,//报价单状态
  quotaStatusDesc?: string,//报价单状态描述
  supplierCompany?: string,// 供应商公司 / 单位
  teamName?: string,//团队名称
  cancelDate?: string,//取消时间
  cancelPersonName?: string,//取消人
  cancelRemarks?: string,//取消说明
  pickupAddress?: string,//详细地址
  pickupCity?: string,//自提市
  pickupDistrict?: string,//自提区 / 县
  pickupProvince?: string,//自提省
  inquriyProductName?: string,//询单产品名称
  quotaQty?: string,//报价数量
  freight?: string,//运费单价
  quotaSpecifications?: string,//报价 - 规格
  quotaPacking?: string//报价 - 包装
  inquiryMasterId?: string,//报价 - 规格
  cas?: string,//报价 - 规格
  sensitiveWords?: string,//报价 - 规格
  hazardousChemicals?: string,//报价 - 规格
  purchaseQty?: string,//报价 - 规格
  inquirySpecRequirements?: string,//报价 - 规格
  inquiryPacking?: string,//报价 - 规格
  deliveryMethod?: string,//送货方式
  inquiryTitle?: string,//询单标题
  quotaDetailList?: any,//关联报价单明细列表
  quotaIntegral?: string,//报价积分
  inquiryDate?: string,//创建日期
  supplementaryNotes?: string,
  inquiryStatusDesc?: string,
  auditPerson?: string,
  auditDate?: string,
  rejectMsg?: string,
  inquiryCompany?: string,
  receiveProvince?: string,
  receiveCity?: string,
  receiveDistrict?: string,
  receiveAddress?: string,
  specRequirements?: string,
  packing?: string,
}

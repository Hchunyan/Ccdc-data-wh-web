export interface XhhyRequest { }

export interface XhhyPaginationRequest extends XhhyRequest {
  pageNumber?: number;
  pageSize?: number;
}

export interface XhhyResponse { }

export interface XhhyListResponse<T> extends XhhyResponse {
  /**
   * 数据
   * @type{任意类型}
   */
  pageData: T[];
  /**
   * 当前页
   */
  pageNumber: number;
  /**
   * 页大小
   */
  pageSize: number;
  /**
   * 总页数
   */
  totalPage: number;
  /**
   * 总条数
   */
  totalSize: number;
}
/**
 * 对应后端的BaseVO
 */
export interface XhhyBaseVO {
  code?: string | number;
  id?: string | number;
  name?: string;
  value: string | number;
}
/** 公用 */
export interface XhhyBaseType {
  id?: string
}
/** 公用 */
export interface XhhyBaseData {
}
/** 公用 */
export interface XhhyBaseId {
  companyId?: string
}

/** 公用 */
export interface XhhyBaseRequest {
  id: string,
  version: string
}
/**
 * 级联
 */
export interface XhhyCascade {
  id?: string;
  name?: string;
  children?: Array<XhhyCascade>;
}
/**
 * 表单验证
 */
export interface XhhyRules {
  required: boolean;
  message: string;
  trigger: string;
}
/**
 * id数组
 */
export interface IdList {
  idList: Array<string>
}

/**
 * 角色下拉框
 */
export interface UserSelectItem {
  roleId: string;
  roleName: string;
}
/**
 * 行业下拉框
 */
export interface SelectIndustry {
  industryId: string;
  industryName: string;
}
/**
 * 拉取团队下拉框
 */
export interface SelectMember {
  code: string;
  name: string;
}
/**
 * 产业链图谱关系结构搜索联想
 */
export interface SelectStructure {
  id: string;
  fullName: string;
}
/**
 * 产业链图谱节点名称搜索联想
 */
export interface ChainCodeName {
  id: string;
  classifyName: string;
}

/**
 * 周涨幅榜出参
 */
export interface XhWeeklyIncrease {
  price: string | number;
  product: string | number;
  ranges: string | number;
  rangesFlag: string | number;

}
export interface PaginationResponse<S> {
  currentSize: number
  pageData: S[]
  pageNumber: number
  pageSize: number
  totalPage: number
  totalSize: number
}
export interface DropdownBox {
  code: string;
  name: string;
}
export interface Pagination {
  pageNumber?: number
  pageSize?: number
  totalSize?: number
  totalPage?: number
}

export interface PageParams {
  pageNumber?: number
  pageSize?: number | undefined
}
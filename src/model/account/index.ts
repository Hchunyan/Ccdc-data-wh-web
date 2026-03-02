/** 用户列表查询接口入参 */
export interface IAccountListQuery{
  /** 手机号 */
  mobile?: string,
  /** 页面起 */
  pageNumber?: number,
  /** 页面大小 */
  pageSize?: number,
  /** 姓名 */
  realName?: string,
  /** 状态(激活为1,禁用为-1) */
  status?: string,
  /** 用户名称 */
  userId?: string,
}

/** 用户列表item出参 */
export interface IAccountItem{
  userId: string,
  /** 记录ID */
  id: string,
  /** 最后登录时间 */
  lastLoginDate: string,
  /** 手机号(登录用) */
  mobile: string,
  /** 姓名 */
  realName: string,
  /** 状态 */
  status: string,
  /** 角色组 */
  roleName: string,
  /** 登录次数 */
  loginTimes: string,
  statusDesc: string,
  /** 角色id */
  roleIds: string,
  roleId: string
}

/** 新增编辑账户入参 */
export interface IAddEditAccountRequest{
  /** 团队ID */
  companyId: string,
  /** 手机号(登录用) */
  mobile: string,
  /** 密码 */
  userPassword: string,
  /** 姓名 */
  realName: string,
  /** 角色id */
  roleIds: string,
  roleId: string,
  /** 状态(激活为1,禁用为0) */
  status: string,
  userId: string,
  id?: string
}

/** 账户详情出参 */
export interface IAccountDetailsResponse{
  /** 记录ID */
  id: string,
  /** 最后登录时间 */
  lastLoginDate: string,
  /** 手机号(登录用) */
  mobile: string,
  /** 姓名 */
  realName: string,
  /** 状态 */
  status: string,
  /** 角色组 */
  roleName: string,
  /** 登录次数 */
  loginTimes: string,
  statusDesc: string,
  roleId: Array<string>
}

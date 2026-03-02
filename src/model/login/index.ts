import { IMenuArray } from "model";

/** 登录入参 */
export interface ILoginRequest{
  username: string;
  password: string
}

/** 登录出参 */
export interface ILoginResponse{
  /** 用户信息 */
  userInfo: IUserInfo;
  /** 左侧菜单树 */
  menuList: IMenuArray;
  /** 公司列表 */
  companyList: ICompanyArray;
  /** 权限按钮 */
  buttonList: Array<string>;
  functionList: Array<string>
}
/**
 * 登录返回用户信息
 */
export interface IUserInfo{
  mobile?: string;
  loginTimes?: string;
  headUrl?: string;
  lastLoginDate?: string;
  userId?: string;
  addDate?: string;
  version?: string;
  token?: string;
  realName: string;
  roleName?: string;
  id?: string;
  position?: string;
  email?: string;
  status?: string;
  roleId?:string
}

/**
 * 登陆返回公司item
 */
export interface ICompanyItem{
  companyId: string;
  companyName: string;
  defaultCompany: string;
}
/**
 * 登录返回公司列表
 */
export interface ICompanyArray extends Array<ICompanyItem> {}

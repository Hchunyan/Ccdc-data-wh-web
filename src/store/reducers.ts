import { combineReducers } from '@reduxjs/toolkit'
import breadcrumbSlice from './slice/title'
import menuListSlice from './slice/menuList'
import companyIdSlice from './slice/companyId'
import userInfoSlice from './slice/userInfo'
import buttonListSlice from './slice/buttonList'
import userIdSlice from './slice/userId'
const rootReducer = combineReducers({
  breadcrumbSlice,
  menuListSlice,
  companyIdSlice,
  userInfoSlice,
  buttonListSlice,
  userIdSlice
})
export default rootReducer

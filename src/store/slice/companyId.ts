import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { AppThunk } from '../index'
export interface CompanyIdState {
  companyId?: string,
}

const initialState: CompanyIdState = {
  companyId: ''
}

export const companyIdSlice = createSlice({
  name: 'companyId',
  initialState,
  reducers: {
    setCompanyIdState(state, action: PayloadAction<CompanyIdState>) {
      state.companyId = action.payload.companyId
    }
  }
})
export const getCompanyIdAsync = (): AppThunk => async (dispatch, getState) => {
  try {
    return Promise.resolve(true)
  } catch (error) {
    return Promise.reject(false)
  }
}

export default companyIdSlice.reducer

export const { setCompanyIdState } = companyIdSlice.actions

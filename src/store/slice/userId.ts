import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { AppThunk } from '../index'
export interface UserIdState {
  userId?: string,
}

const initialState: UserIdState = {
  userId: ''
}

export const userIdSlice = createSlice({
  name: 'userId',
  initialState,
  reducers: {
    setUserIdState(state, action: PayloadAction<UserIdState>) {
      state.userId = action.payload.userId
    }
  }
})
export const getUserIdSliceAsync = (): AppThunk => async (dispatch, getState) => {
  try {
    return Promise.resolve(true)
  } catch (error) {
    return Promise.reject(false)
  }
}

export default userIdSlice.reducer

export const { setUserIdState } = userIdSlice.actions

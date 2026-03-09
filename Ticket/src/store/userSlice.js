import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  currentUser: null,
  isAuthenticated: false,
  role: null, // 'employee' or 'admin'
  loading: false,
  error: null
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action) => {
      const { user, role } = action.payload
      state.currentUser = user
      state.isAuthenticated = true
      state.role = role
      state.error = null
    },
    
    logout: (state) => {
      state.currentUser = null
      state.isAuthenticated = false
      state.role = null
    },
    
    updateUser: (state, action) => {
      state.currentUser = { ...state.currentUser, ...action.payload }
    },
    
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    
    setError: (state, action) => {
      state.error = action.payload
    },
    
    clearError: (state) => {
      state.error = null
    }
  }
})

export const {
  login,
  logout,
  updateUser,
  setLoading,
  setError,
  clearError
} = userSlice.actions

export default userSlice.reducer

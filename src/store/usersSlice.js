import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  if (!res.ok) throw new Error('Failed to fetch users')
  return res.json()
})

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    status: 'idle',
    error: null
  },
  reducers: {
    addLocalUser(state, action) {
      state.list.unshift(action.payload)
    },
    updateUser(state, action) {
      const idx = state.list.findIndex(u => String(u.id) === String(action.payload.id))
      if (idx !== -1) state.list[idx] = { ...state.list[idx], ...action.payload }
    },
    deleteUser(state, action) {
      state.list = state.list.filter(u => String(u.id) !== String(action.payload))
    },
    sortBy(state, action) {
      const key = action.payload
      state.list.sort((a,b)=>{
        const aa = (a[key] || '').toString().toLowerCase()
        const bb = (b[key] || '').toString().toLowerCase()
        if (aa < bb) return -1
        if (aa > bb) return 1
        return 0
      })
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchUsers.pending, s => { s.status='loading' })
      .addCase(fetchUsers.fulfilled, (s,a) => { s.status='succeeded'; s.list = a.payload })
      .addCase(fetchUsers.rejected, (s,a) => { s.status='failed'; s.error = a.error.message })
  }
})

export const { addLocalUser, updateUser, deleteUser, sortBy } = usersSlice.actions
export default usersSlice.reducer

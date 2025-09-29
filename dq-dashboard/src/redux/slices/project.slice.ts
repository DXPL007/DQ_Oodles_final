import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  pages: [],
  currentPage: {},
  currentProject: {}
}

const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {
    setPages: (state, action) => {
      state.pages = action.payload
    },

    setCurrentPage: (state, action) => {
      state.currentPage = action.payload
    },

    setCurrentProject: (state, action) => {
      state.currentProject = action.payload
    }
  }
})

export const { setPages, setCurrentPage, setCurrentProject } = projectSlice.actions

export default projectSlice.reducer

import { createSlice } from '@reduxjs/toolkit'
import store from 'store'


export interface LoggedInUserType {
  id: string,
  first_name: string,
  last_name: string,
  email: string,
  role: string,
}

// basiacally isUserLoggedIn shows whether token is present or not in storage
const initialState = {
  isUserLoggedIn: store.get(`${import.meta.env.VITE_APP_ACCESS_TOKEN_KEY}`) ? true : false,
  loggedInUser: undefined as (LoggedInUserType | undefined),
  loading: false
}

const sessionSlice = createSlice({
  name: 'session',
  initialState: initialState,
  reducers: {
    setTokenSession: (state, action) => {
      store.set(import.meta.env.VITE_APP_ACCESS_TOKEN_KEY || '', action.payload)
      state.isUserLoggedIn = true
    },

    setLoggedInUser: (state, action) => {
      state.loggedInUser = action.payload
    },

    destroyAuthSession: (state) => {
      store.clearAll();
      state.isUserLoggedIn = false;
      state.loggedInUser = undefined;
      window.location.replace('/login')
    }

  },
})

export const { setTokenSession, destroyAuthSession, setLoggedInUser } = sessionSlice.actions

export default sessionSlice.reducer

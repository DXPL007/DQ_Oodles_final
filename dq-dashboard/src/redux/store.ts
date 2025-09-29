import { configureStore } from '@reduxjs/toolkit'
import secessionSlice from './slices/session.slice'
import projectReducer from './slices/project.slice'
import builderReducer from './slices/builder.slice'
import { 
  authApi, 
  projectApi, 
  pageApi, 
  categoryApi,
  builderApi,
  formSubmissionApiSlice
} from './api'

export const store = configureStore({
  reducer: {
    session: secessionSlice,
    project: projectReducer,
    builder: builderReducer,
    [authApi.reducerPath]: authApi.reducer,
    [projectApi.reducerPath]: projectApi.reducer,
    [pageApi.reducerPath]: pageApi.reducer,
    [categoryApi.reducerPath]: categoryApi.reducer,
    [builderApi.reducerPath]: builderApi.reducer,
    [formSubmissionApiSlice.reducerPath]: formSubmissionApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      projectApi.middleware,
      pageApi.middleware,
      categoryApi.middleware,
      builderApi.middleware,
      formSubmissionApiSlice.middleware,
    ),
})

// Infer the `RootState` and `AppDispatch` types for TypeScript
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store

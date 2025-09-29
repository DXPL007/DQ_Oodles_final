import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Provider } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import store from './redux/store.ts'


createRoot(document.getElementById('root')!).render(
  
    <Provider store={store}>
    <App />
    <ToastContainer autoClose={2000} pauseOnHover theme={'colored'} />
  </Provider>
  
)

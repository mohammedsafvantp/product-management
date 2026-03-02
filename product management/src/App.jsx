
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Header from './components/Header'
import { ToastContainer } from 'react-toastify'
import Admin from './pages/Admin'


function App() {
 

  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <Header/>
     <Routes>
      <Route path='/' element={<Landing/>}/>
      <Route path='/register' element={<Auth insideRegister={true} />}/>
      <Route path='/login' element={<Auth/>}/>
      <Route path='/admin' element={<Admin/>}/>
     </Routes>
    </>
  )
}

export default App

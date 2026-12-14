import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import CreateEvent from './pages/CreateEvent'
import { Toaster } from 'react-hot-toast'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import LandingBuilder from './pages/LandingBuilder'

function App() {
  const { authUser } = useContext(AuthContext);
  return (
    <div>
      <Toaster />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/dashboard' element={authUser ? <Dashboard /> : <Login />} />
        <Route path='/dashboard/createevent' element={authUser ? <CreateEvent /> : <Login />} />
        <Route path='/dashboard/events/:eventId/landing' element={authUser ? <LandingBuilder /> : <Login />} />
      </Routes>
    </div>
  )
}

export default App

import './App.css'
import { Routes, Route } from 'react-router-dom'
import { Cadastro } from "./pages/Cadastro"
import { Login } from "./pages/Login"
import { Pensamentos } from "./pages/Pensamentos"
import { ProtectedRoute } from './components/ProtectedRoute'

function App() {
  return (
    <div className='App'>
      <Routes>
        <Route path='/' element={<Cadastro />} />
        <Route path='/login' element={<Login />} />
        <Route path='/pensamentos' element={
          <ProtectedRoute>
            <Pensamentos />
          </ProtectedRoute>
        } />
         <Route path='*' element={<Login />} /> {/*ROTA NÃO ENCONTRADA*/}
      </Routes>
    </div>
  )
}

export default App

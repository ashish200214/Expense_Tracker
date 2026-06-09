import Expense from "./components/Expense"
import HomePage from "./components/HomePage"
import Login from "./components/Login"
import ProtectedHomeRoute from "./components/ProtectedHomePage"
import Register from "./components/Register"

import { Route, Routes } from "react-router-dom"
function App() {

  return(
    <>
    <Routes>
    //public routes
      <Route path="/" element={<Login />}></Route>

      <Route path="/register" element={<Register />}></Route>

      <Route path="/login" element={< Login/>}></Route>
      //protected routes
      <Route
          path="/home"
          element={
            <ProtectedHomeRoute>
              < HomePage/>
            </ProtectedHomeRoute>            
          }
        />
        <Route
          path="/expense"
          element={
              < Expense/>
          }
        />
        
    </Routes>
    
    </>
  )
}

export default App 

import AddCategory from "./components/AddCategory"
import AddExpense from "./components/AddExpense"
import Category from "./components/Category"
import Expense from "./components/Expense"
import HomePage from "./components/HomePage"
import Login from "./components/Login"
import Profile from "./components/Profile"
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
        <Route path="/profile" element={
          <ProtectedHomeRoute>
            <Profile />
          </ProtectedHomeRoute>
        }></Route>
        <Route
          path="/expense"
          element={
            <ProtectedHomeRoute>
              <Expense />
            </ProtectedHomeRoute>
          }
        />

        <Route path="/category/add" element={
          <ProtectedHomeRoute >
            <AddCategory />
          </ProtectedHomeRoute>
        }>

        </Route>

        <Route path="/category" element={
          <ProtectedHomeRoute>
            <Category />
          </ProtectedHomeRoute>
        }>

        </Route>
        <Route
          path="/expense/add"
          element={
            <ProtectedHomeRoute>
              <AddExpense />
            </ProtectedHomeRoute>
          }
        />
        
    </Routes>
    
    </>
  )
}

export default App 

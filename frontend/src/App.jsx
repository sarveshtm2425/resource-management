import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/login/controller'
import Register from './pages/adminregister'
import Admin from './pages/login/admin'
import Employee from './pages/login/employee'
import ProjectManager from './pages/login/projectmanager'
import ResourceManager from './pages/login/resourcemanager'
import Employeeregister from './pages/employeeregister'
import ProjectManagerregister from './pages/projectmanagerregister'
import ResourceManagerregister from './pages/resourcemanagerregister'
import A_Dashboard from './pages/admin/a_dashboard'
import E_Dashboard from './pages/employee/e_dashboard'
import PM_Dashboard from './pages/productmanager/pm_dashboard'
import RM_Dashboard from './pages/resourcemanager/rm_dashboard'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  

  return (
   <BrowserRouter>
      <Routes>
          <Route path="/" element={<Login/>}>
            <Route path="admin" element={<Admin/>}/>
            <Route path="employee" element={<Employee/>}/>
            <Route path="projectmanager" element={<ProjectManager/>}/>
            <Route path="resourcemanager" element={<ResourceManager/>}/>
          </Route>
          <Route path="/a_dashboard" element={<A_Dashboard/>}/>
          <Route path="/e_dashboard" element={<E_Dashboard/>}/>
          <Route path="/pm_dashboard" element={<PM_Dashboard/>}/>
          <Route path="/rm_dashboard" element={<RM_Dashboard/>}/>
          <Route path="/adminregister" element={<Register/>}/>
          <Route path="/employeeregister" element={<Employeeregister/>}/>
          <Route path="/projectmanagerregister" element={<ProjectManagerregister/>}/>
          <Route path="/resourcemanagerregister" element={<ResourceManagerregister/>}/>
      </Routes>
      <ToastContainer position="bottom-right" autoClose={3000} theme="colored" />
   </BrowserRouter>
  )
}

export default App

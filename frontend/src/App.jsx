import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/login/controller'
import Dashboard from './pages/dashboard'
import Register from './pages/adminregister'
import Admin from './pages/login/admin'
import Employee from './pages/login/employee'
import ProjectManager from './pages/login/projectmanager'
import ResourceManager from './pages/login/resourcemanager'
import Employeeregister from './pages/employeeregister'
import ProjectManagerregister from './pages/projectmanagerregister'
import ResourceManagerregister from './pages/resourcemanagerregister'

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
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/adminregister" element={<Register/>}/>
          <Route path="/employeeregister" element={<Employeeregister/>}/>
          <Route path="/projectmanagerregister" element={<ProjectManagerregister/>}/>
          <Route path="/resourcemanagerregister" element={<ResourceManagerregister/>}/>
      </Routes>
   </BrowserRouter>
  )
}

export default App

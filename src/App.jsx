import { Routes,Route } from 'react-router-dom';
//import { Layout } from 'lucide-react';
import React from 'react'
import Preview from './Pages/Preview';
import Login from './Pages/Login';
import Dashboard from './Pages/Dashboard'
import Layout from './Pages/Layout';
import ResumeBuilder from './Pages/ResumeBuilder'
import Home from './Pages/Home'
const App = () => {
  return (
    <>
    <Routes>
        <Route path='/' element={<Home/>}/>

        <Route path='app' element={<Layout/>}>
          <Route index element={<Dashboard/>}/>
          <Route path='builder/:resumeId' element={<ResumeBuilder />}/>
        </Route>

        <Route path='view/:resumeId' element={<Preview/>}/>
        <Route path='login' element={<Login />}/>


    </Routes>
    
    </>
  
  )
}
export default App;
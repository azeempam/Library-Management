import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Books from './pages/Books'
import Auth from './pages/Auth'
import AppNav from './components/AppNav'

export default function App(){
  return (
    <div>
      <AppNav />
      <div className="app-container container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </div>
    </div>
  )
}


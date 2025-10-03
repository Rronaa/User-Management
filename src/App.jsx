import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import UserList from './pages/UserList'
import UserDetails from './pages/UserDetails'

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <Link to="/" className="brand">User Management</Link>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/user/:id" element={<UserDetails />} />
        </Routes>
      </main>
    </div>
  )
}



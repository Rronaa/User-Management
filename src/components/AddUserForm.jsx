import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addLocalUser } from '../store/usersSlice'

export default function AddUserForm(){
  const dispatch = useDispatch()
  const users = useSelector(s => s.users.list)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')

  const handleSubmit = e => {
    e.preventDefault()
    if(!name.trim() || !email.trim()){ alert('Name and email are required'); return }

    const maxId = users.reduce((m,u)=> Math.max(m, Number(u.id || 0)),0)
    const newUser = {
      id: maxId+1,
      name: name.trim(),
      email: email.trim(),
      company:{ name: company.trim()||'Local Company' },
      address:{ street:'', suite:'', city:'', zipcode:''},
      phone:'', website:''
    }
    dispatch(addLocalUser(newUser))
    setName(''); setEmail(''); setCompany('')
  }

  return (
    <form onSubmit={handleSubmit} style={{display:'flex', gap:8, alignItems:'center', flexWrap:'wrap'}}>
      <div style={{flex:1, minWidth:180}}><input className="input" placeholder="Name *" value={name} onChange={e=>setName(e.target.value)} /></div>
      <div style={{flex:1, minWidth:180}}><input className="input" placeholder="Email *" value={email} onChange={e=>setEmail(e.target.value)} /></div>
      <div style={{minWidth:160}}><input className="input" placeholder="Company" value={company} onChange={e=>setCompany(e.target.value)} /></div>
      <button className="btn btn-primary" type="submit">Add User</button>
    </form>
  )
}

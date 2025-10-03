import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { updateUser } from '../store/usersSlice'

export default function UserCard({ user, onDelete }) {
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [company, setCompany] = useState(user.company?.name || '')
  const [website, setWebsite] = useState(user.website || '')

  const handleSave = () => {
    dispatch(updateUser({
      id: user.id,
      name: name.trim(),
      email: email.trim(),
      company: { name: company.trim() || 'Local Company' },
      website: website.trim()
    }))
    setIsEditing(false)
  }

  const handleCancel = () => {
    setName(user.name)
    setEmail(user.email)
    setCompany(user.company?.name || '')
    setWebsite(user.website || '')
    setIsEditing(false)
  }

  return (
    <div className="card">
      {isEditing ? (
        <div style={{display:'flex', flexDirection:'column', gap:6}}>
          <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
          <input className="input" value={company} onChange={e=>setCompany(e.target.value)} placeholder="Company" />
          <input className="input" value={website} onChange={e=>setWebsite(e.target.value)} placeholder="Website" />
        </div>
      ) : (
        <>
          <h3>{user.name}</h3>
          <div className="meta">{user.email} • {user.company?.name || '—'}</div>
          <div style={{fontSize:13, color:'#444'}}>
            <div>Phone: {user.phone || '—'}</div>
            <div>Website: {user.website || '—'}</div>
          </div>
        </>
      )}

      <div className="actions" style={{marginTop:10}}>
        <Link className="link" to={`/user/${user.id}`}>Details</Link>
        {isEditing ? (
          <>
            <button className="btn" style={{background:'#3b82f6'}} onClick={handleSave}>Save</button>
            <button className="btn" style={{background:'#f59e0b'}} onClick={handleCancel}>Cancel</button>
          </>
        ) : (
          <>
            <button className="btn" style={{background:'#3b82f6'}} onClick={()=>setIsEditing(true)}>Edit</button>
            <button className="btn" style={{background:'#ef4444'}} onClick={onDelete}>Delete</button>
          </>
        )}
      </div>
    </div>
  )
}

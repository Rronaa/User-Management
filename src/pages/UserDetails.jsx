import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { updateUser, deleteUser } from '../store/usersSlice'

export default function UserDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const user = useSelector(s => s.users.list.find(u => String(u.id) === String(id)))

  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [company, setCompany] = useState(user?.company?.name || '')
  const [website, setWebsite] = useState(user?.website || '')

  if (!user) return (
    <div className="details">
      <p>User not found.</p>
      <Link to="/">Back to list</Link>
    </div>
  )

  const handleDelete = () => {
    if (!confirm('Delete this user?')) return
    dispatch(deleteUser(user.id))
    navigate('/')
  }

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
    <div className="details">
      {isEditing ? (
        <div style={{display:'flex', flexDirection:'column', gap:8}}>
          <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
          <input className="input" value={company} onChange={e=>setCompany(e.target.value)} placeholder="Company" />
          <input className="input" value={website} onChange={e=>setWebsite(e.target.value)} placeholder="Website" />
          <div style={{display:'flex', gap:8}}>
            <button className="btn" style={{background:'#3b82f6'}} onClick={handleSave}>Save</button>
            <button className="btn" style={{background:'#f59e0b'}} onClick={handleCancel}>Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <h2>{user.name}</h2>
          <div style={{color:'#555', marginBottom:8}}>{user.email} • {user.company?.name}</div>

          <h4>Contact</h4>
          <p>Phone: {user.phone || '—'}</p>
          <p>Website: {user.website || '—'}</p>

          <h4>Address</h4>
          <p>
            {user.address?.street || ''} {user.address?.suite || ''} <br />
            {user.address?.city || ''} {user.address?.zipcode || ''}
          </p>

          <div style={{display:'flex', gap:8, marginTop:12}}>
            <button className="btn" style={{background:'#3b82f6'}} onClick={()=>setIsEditing(true)}>Edit</button>
            <button className="btn" style={{background:'#ef4444'}} onClick={handleDelete}>Delete</button>
            <Link to="/" className="link" style={{alignSelf:'center'}}>Back</Link>
          </div>
        </>
      )}
    </div>
  )
}

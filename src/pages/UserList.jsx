import React, { useEffect, useMemo, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchUsers, deleteUser, sortBy } from '../store/usersSlice'
import UserCard from '../components/UserCard'
import AddUserForm from '../components/AddUserForm'

export default function UserList() {
  const dispatch = useDispatch()
  const { list, status, error } = useSelector(s => s.users)
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('name')

  useEffect(()=>{ if(status === 'idle') dispatch(fetchUsers()) },[status, dispatch])
  useEffect(()=>{ if(sort) dispatch(sortBy(sort)) },[sort, dispatch])

  const filtered = useMemo(()=>{
    const qlow = q.trim().toLowerCase()
    if(!qlow) return list
    return list.filter(u => (u.name||'').toLowerCase().includes(qlow) || (u.email||'').toLowerCase().includes(qlow))
  },[list,q])

  return (
    <div>
      <div className="form"><AddUserForm /></div>

      <div className="controls">
        <input className="input" placeholder="Search by name or email..." value={q} onChange={e=>setQ(e.target.value)} />
        <select className="select" value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="name">Sort by name</option>
          <option value="email">Sort by email</option>
        </select>
        <div style={{flex:1}} />
        {status==='loading' && <div>Loading...</div>}
        {status==='failed' && <div style={{color:'red'}}>Error: {error}</div>}
      </div>

      <div className="grid" style={{marginTop:12}}>
        {filtered.map(u=>(<UserCard key={u.id} user={u} onDelete={()=>dispatch(deleteUser(u.id))} />))}
      </div>

      {filtered.length === 0 && <p style={{marginTop:16}}>No users found.</p>}
    </div>
  )
}

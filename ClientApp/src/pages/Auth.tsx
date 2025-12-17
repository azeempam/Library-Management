import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Auth(){
  const [isLogin, setIsLogin] = useState(true)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  async function submit(e: React.FormEvent){
    e.preventDefault()
    setLoading(true)
    setMessage('')
    const url = isLogin ? '/api/auth/login' : '/api/auth/register'
    try{
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await res.json()
      if(res.ok && data.token){
        localStorage.setItem('token', data.token)
        setMessage('Success! Redirecting...')
        setTimeout(() => navigate('/books'), 500)
      } else {
        setMessage(data.message || 'Error')
      }
    }catch(err){
      setMessage('Network error - is the backend running on port 5000?')
    }
    setLoading(false)
  }

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-6">
        <div className="card p-4 card-book">
          <h3 className="mb-3">{isLogin ? 'Login' : 'Register'}</h3>
          {message && <div className={`alert alert-${message.includes('Success') || message.includes('Error') && message.includes('username') ? 'info' : 'danger'}`}>{message}</div>}
          <form onSubmit={submit}>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input className="form-control" value={username} onChange={e => setUsername(e.target.value)} required disabled={loading} />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} required disabled={loading} />
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Loading...' : (isLogin ? 'Login' : 'Register')}</button>
              <button type="button" className="btn btn-link" onClick={() => { setIsLogin(!isLogin); setMessage('') }} disabled={loading}>
                {isLogin ? 'Need an account? Register' : 'Have an account? Login'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

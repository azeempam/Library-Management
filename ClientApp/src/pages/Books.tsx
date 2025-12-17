import React, { useEffect, useState } from 'react'

type Book = {
  id?: number
  title: string
  author: string
  description?: string
  publishedYear?: number
}

export default function Books(){
  const [books, setBooks] = useState<Book[]>([])
  const [editing, setEditing] = useState<Book | null>(null)
  const [form, setForm] = useState<Book>({title:'', author:''})

  useEffect(() => { fetchBooks() }, [])

  async function fetchBooks(){
    try{
      const res = await fetch('/api/books')
      const data = await res.json()
      setBooks(data)
    }catch(err){ console.error(err) }
  }

  function startEdit(b: Book){ setEditing(b); setForm(b) }
  function cancelEdit(){ setEditing(null); setForm({title:'', author:''}) }

  async function save(e: React.FormEvent){
    e.preventDefault()
    const token = localStorage.getItem('token')
    if (!token) {
      alert('Please login first')
      return
    }
    try{
      const method = editing && editing.id ? 'PUT' : 'POST'
      const url = editing && editing.id ? `/api/books/${editing.id}` : '/api/books'
      const res = await fetch(url, { 
        method, 
        headers: {
          'Content-Type':'application/json',
          'Authorization': `Bearer ${token}`
        }, 
        body: JSON.stringify(form) 
      })
      if(res.ok){ fetchBooks(); cancelEdit() }
      else {
        const error = await res.json()
        alert(`Error: ${error.message || 'Failed to save'}`)
      }
    }catch(err){ console.error(err); alert('Network error') }
  }

  async function remove(id?: number){
    if(!id) return
    if(!confirm('Delete this book?')) return
    const token = localStorage.getItem('token')
    if (!token) {
      alert('Please login first')
      return
    }
    try {
      const res = await fetch(`/api/books/${id}`, { 
        method:'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      if(res.ok) fetchBooks()
      else alert('Error deleting book')
    } catch(err) { console.error(err); alert('Network error') }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Books</h2>
        <button className="btn btn-outline-primary" onClick={() => setEditing({title:'', author:''})}>Add Book</button>
      </div>

      {editing && (
        <div className="card p-3 mb-3 card-book">
          <form onSubmit={save}>
            <div className="mb-2">
              <input className="form-control" placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
            </div>
            <div className="mb-2">
              <input className="form-control" placeholder="Author" value={form.author} onChange={e => setForm({...form, author: e.target.value})} required />
            </div>
            <div className="mb-2">
              <input className="form-control" placeholder="Published Year" value={form.publishedYear || ''} onChange={e => setForm({...form, publishedYear: Number(e.target.value)})} />
            </div>
            <div className="mb-2">
              <textarea className="form-control" placeholder="Description" value={form.description || ''} onChange={e => setForm({...form, description: e.target.value})} />
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-primary" type="submit">Save</button>
              <button className="btn btn-outline-secondary" type="button" onClick={cancelEdit}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="row">
        {books.map(b => (
          <div className="col-md-4 mb-3" key={b.id}>
            <div className="card p-3 card-book h-100">
              <h5>{b.title}</h5>
              <p className="text-muted small mb-1">{b.author} • {b.publishedYear}</p>
              <p>{b.description}</p>
              <div className="mt-auto d-flex gap-2">
                <button className="btn btn-sm btn-outline-primary" onClick={() => startEdit(b)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => remove(b.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}



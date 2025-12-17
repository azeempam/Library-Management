import React from 'react'

export default function Home(){
  return (
    <div className="hero">
      <div className="row align-items-center">
        <div className="col-md-8">
          <h1>Welcome to LibraryHub</h1>
          <p className="lead">Manage books quickly — add, edit, and remove books. Responsive UI with React + TypeScript.</p>
          <a className="btn btn-primary me-2" href="/books">View Books</a>
          <a className="btn btn-outline-secondary" href="/auth">Login / Register</a>
        </div>
        <div className="col-md-4 text-center">
          <img src="/books-illustration.svg" alt="books" style={{maxWidth: '220px'}}/>
        </div>
      </div>
    </div>
  )
}

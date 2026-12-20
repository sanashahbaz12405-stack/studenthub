import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import './App.css'

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🎓 StudentHub</h2>
      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/add">Add Student</Link>
        <Link to="/students">All Students</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  )
}

function Dashboard({ students }) {
  return (
    <div className="card">
      <h1>Welcome to StudentHub</h1>
      <p>Total Students: <b>{students.length}</b></p>
      <p>Manage your students easily - add, view and search.</p>
      <Link to="/add"><button>Add New Student</button></Link>
    </div>
  )
}

function AddStudent({ addStudent }) {
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [email, setEmail] = useState('')
  const navigate = useNavigate()
  const submit = (e) => {
    e.preventDefault()
    if (!name || !course) return alert('Name aur Course zaroori hai')
    addStudent({ id: Date.now(), name, course, email })
    navigate('/students')
  }
  return (
    <div className="card">
      <h1>Add Student</h1>
      <form onSubmit={submit}>
        <input placeholder="Student Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Course e.g. BS CS" value={course} onChange={e => setCourse(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <button type="submit">Save Student</button>
      </form>
    </div>
  )
}

function AllStudents({ students, deleteStudent }) {
  const [search, setSearch] = useState('')
  const filtered = students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()))
  return (
    <div className="card">
      <h1>All Students ({filtered.length})</h1>
      <input placeholder="Search by name..." value={search} onChange={e => setSearch(e.target.value)} />
      {filtered.length === 0 && <p>No students yet. Pehle Add Student se add karo.</p>}
      {filtered.map(s => (
        <div key={s.id} className="student-row">
          <div><b>{s.name}</b><br /><small>{s.course} | {s.email}</small></div>
          <button className="del" onClick={() => deleteStudent(s.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

function About() {
  return <div className="card"><h1>About StudentHub</h1><p>StudentHub ek simple student management system hai. Is me aap students ko add, dekh aur delete kar sakte hain. Ye React + Vite se bana hai.</p></div>
}
function Contact() {
  return <div className="card"><h1>Contact Us</h1><p>Email: info@studenthub.com<br />Phone: 0300-1234567<br />Address: Rawalpindi, Pakistan</p></div>
}

export default function App() {
  const [students, setStudents] = useState(() => JSON.parse(localStorage.getItem('students') || '[]'))
  useEffect(() => { localStorage.setItem('students', JSON.stringify(students)) }, [students])
  const addStudent = (s) => setStudents([...students, s])
  const deleteStudent = (id) => setStudents(students.filter(s => s.id !== id))
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard students={students} />} />
          <Route path="/add" element={<AddStudent addStudent={addStudent} />} />
          <Route path="/students" element={<AllStudents students={students} deleteStudent={deleteStudent} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
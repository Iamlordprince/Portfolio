import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './Components/Home'
import About from './Components/About'
import Contact from './Components/Contact'
import Experienc from './Components/Experienc'
import Skills from './Components/Skills'
import Project from './Components/Project'
import './App.css'


const App = () => {
  return (
    <>
      <nav style={{ padding: 12 }}>
        <Link to="/" style={{ marginRight: 8 }}>Home</Link>
        <Link to="/about" style={{ marginRight: 8 }}>About</Link>
        <Link to="/contact" style={{ marginRight: 8 }}>Contact</Link>
        <Link to="/projects" style={{ marginRight: 8 }}>Projects</Link>
        <Link to="/skills" style={{ marginRight: 8 }}>Skills</Link>
        <Link to="/experienc">Experience</Link>
      </nav>

      <main style={{ padding: 12 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects" element={<Project />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/experienc" element={<Experienc />} />
        </Routes>
      </main>
    </>
  )
}

export default App

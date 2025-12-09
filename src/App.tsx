import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Home.tsx'
import About from './About.tsx'
import Projects from './Projects.tsx'
import Resume from './Resume.tsx'
import Contact from './Contact.tsx'

export default function App() {
  return (
    <Router>
      <header style={{background:'#1e293b', padding:'20px'}}>
        <div className="container">
          <h1>Joe Alcorn</h1>
          <nav>
            <a href="/">Home</a> | <a href="/about">About</a> | <a href="/projects">Projects</a> | 
            <a href="/resume">Resume</a> | <a href="/contact">Contact</a>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer style={{background:'#1e293b', padding:'40px', marginTop:'100px'}}>
        <div className="container">
          © 2025 Joe Alcorn • MET CS601 Term Project • React + TypeScript
        </div>
      </footer>
    </Router>
  )
}
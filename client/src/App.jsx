import React from 'react'
import './App.css'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import About from './About.jsx'
import Contact from './Contact.jsx'
import Projects from './Projects.jsx'
import Services from './Services.jsx'
import SignUp from './SignUp.jsx'
import SignIn from './SignIn.jsx'
import Education from './Education.jsx'
import Project from './Project.jsx'
import AddContact from './AddContact.jsx'
import ContactsList from './ContactsList.jsx'
import EducationList from './EducationList.jsx'
import ProjectsList from './ProjectsList.jsx'
import EditContact from './EditContact.jsx'
import EditEducation from './EditEducation.jsx'
import EditProject from './EditProject.jsx'
import logo from './assets/jntech1.png'

function App() {
  const navigate = useNavigate();
  const userRole = localStorage.getItem("userRole");

  function handleSignOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("userRole");
    alert("You have been signed out");
    navigate("/");
  }

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="navbar-brand">
            {<img src={logo} alt="JN-Tech Logo" className="logo" /> }
          </div>
          <ul className="nav-items">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About Me</Link>
            </li>
            <li>
              <Link to="/projects">Projects</Link>
            </li>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li className="dropdown">
              <span className="dropdown-toggle">Projects</span>
              <ul className="dropdown-menu">
                <li><Link to="/projects">View Projects Page</Link></li>
                {userRole === 'admin' && <li><Link to="/project">Add Project</Link></li>}
                <li><Link to="/projects-list">List Projects</Link></li>
              </ul>
            </li>
            <li className="dropdown">
              <span className="dropdown-toggle">Education</span>
              <ul className="dropdown-menu">
                {userRole === 'admin' && <li><Link to="/education">Add Education</Link></li>}
                <li><Link to="/education-list">List Education</Link></li>
              </ul>
            </li>
            <li className="dropdown">
              <span className="dropdown-toggle">Contact</span>
              <ul className="dropdown-menu">
                <li><Link to="/contact">Contact Me</Link></li>
                {userRole === 'admin' && <li><Link to="/add-contact">Add Contact</Link></li>} {/* I added this conditional structure to manage the roles. Only admin will view the other options */}
                <li><Link to="/contacts-list">List Contacts</Link></li>
              </ul>
            </li>
            <li>
              <Link to="/signup">Sign Up</Link>
            </li>
            <li>
              <Link to="/signin">Sign In</Link>
            </li>
            <li>
              <button onClick={handleSignOut} style={{ cursor: 'pointer', padding: '0.5rem 1rem', border: 'none', background: 'transparent', fontWeight: '500', fontSize: '1rem' }}>Sign Out</button>
            </li>
          </ul>
        </nav>
      </header>
      <main> {/* added routes inside main for better structure */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/add-contact" element={<AddContact />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/education" element={<Education />} />
          <Route path="/project" element={<Project />} />
          <Route path="/contacts-list" element={<ContactsList />} />
          <Route path="/education-list" element={<EducationList />} />
          <Route path="/projects-list" element={<ProjectsList />} />
          <Route path="/edit-contact/:id" element={<EditContact />} />
          <Route path="/edit-education/:id" element={<EditEducation />} />
          <Route path="/edit-project/:id" element={<EditProject />} />
        </Routes>
      </main>
    </>
  )
}

function Home() { // added the home component as a function not a route as other components
  return (
    <div className="home-container">
      <section className="welcome-section">
        <h1>Welcome to My Portfolio</h1>
        <p className="welcome-message">
          Hello! My name is <b>Josias Mefire Ndam</b>, I am a student at Centennial College and my major is Software engineering technology
          and artificial intelligence. This portfolio showcases my skills, projects, and services I offer as an aspiring software developer.
        </p>
      </section>

      <section className="mission-section">
        <h2>Mission Statement</h2>
        <p className="mission-statement">
         I have a goal, to enhance the use of artificial intelligence in software development to create smarter, 
         more efficient applications that improve user experiences and solve real-world problems small and medium size businesses.
        </p>
      </section>

      <section className="cta-section">
        <h3>Get to Know Me Better</h3>
        <div className="cta-buttons">
          <Link to="/about" className="cta-button primary">
            Learn About Me
          </Link>
          <Link to="/projects" className="cta-button secondary">
            View My Projects
          </Link>
          <Link to="/contact" className="cta-button secondary">
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  )
}

export default App

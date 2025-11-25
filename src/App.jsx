import { useState } from 'react'
import React from 'react'
import Header from "./components/Header";
import About from "./components/About";
import Contact from './components/Contact';


function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="app-background">  

      <header className="web-header">
        <nav className="navbar">

          <div className="Left-section">
            <h1 className="logo lg-heading text-light">WT</h1>
          </div>

          <div className="right-section">
            <ul className="nav-items">

              <li
                className={`nav-item ${page === "home" ? "active" : ""}`}
                onClick={() => setPage("home")}
              >
                Home
              </li>

              <li
                className={`nav-item ${page === "about" ? "active" : ""}`}
                onClick={() => setPage("about")}
              >
                About
              </li>

              <li
                className={`nav-item ${page === "contact" ? "active" : ""}`}
                onClick={() => setPage("contact")}
              >
                Contact
              </li>

            </ul>
          </div>

        </nav>
      </header>

     
      {page === "home" && <Header />}
      {page === "about" && <About />}
      {page === "contact" && <Contact />}

    </div>
  );
}

export default App;
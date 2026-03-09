import React, { useState } from "react";
import "./index.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="app-container">
      <header className="gov-header">
        <h1>Karnataka Government Portal</h1>
      </header>

      <nav className="navbar">
        <ul>
          <li><button onClick={() => setPage("home")}>Home</button></li>
          <li><button onClick={() => setPage("categories")}>Categories</button></li>
          <li><button onClick={() => setPage("settings")}>Settings</button></li>
          <li><button onClick={() => setPage("login")}>Login</button></li>
          <li><button onClick={() => setPage("services")}>Services</button></li>
          <li><button onClick={() => setPage("contact")}>Contact</button></li>
        </ul>
      </nav>

      <main className="page-content">
        {page === "home" && <Home />}
        {page === "categories" && <Categories />}
        {page === "settings" && <Settings />}
        {page === "login" && <Login />}
        {page === "services" && <Services />}
        {page === "contact" && <Contact />}
      </main>

      <footer className="gov-footer">
        <p>© 2026 Government of Karnataka</p>
      </footer>
    </div>
  );
}

function Home() {
  return <h2>Welcome to the Karnataka Government Portal</h2>;
}

function Categories() {
  return <h2>Browse Departments and Categories</h2>;
}

function Settings() {
  return <h2>Adjust Your Preferences</h2>;
}

function Login() {
  return (
    <div className="login-container">
      <h2>Citizen Login</h2>
      <form>
        <label>Username</label>
        <input type="text" />
        <label>Password</label>
        <input type="password" />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

function Services() {
  return <h2>Explore Government Services</h2>;
}

function Contact() {
  return <h2>Contact Information and Support</h2>;
}

export default App;


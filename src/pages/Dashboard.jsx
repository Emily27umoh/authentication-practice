import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard">
      <nav className="navbar">
        <h3>MyApp</h3>
        <div className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profile">Profile</Link>
          <button className="logout-btn">Logout</button>
        </div>
      </nav>

      <main className="content">
        <h2>Welcome back, Emilia </h2>
        <p>Here's a quick look at your account.</p>

        <div className="cards">
          <div className="card">
            <h4>Projects</h4>
            <p className="number">4</p>
          </div>
          <div className="card">
            <h4>Messages</h4>
            <p className="number">12</p>
          </div>
          <div className="card">
            <h4>Last login</h4>
            <p className="number">Today</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;

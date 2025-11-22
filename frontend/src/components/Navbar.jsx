import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-brand">HRMS</div>
        <div className="navbar-nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/employees">Employees</Link>
          <Link to="/teams">Teams</Link>
          <Link to="/logs">Logs</Link>
          <span style={{ marginLeft: '10px' }}>{user?.name || user?.email}</span>
          <button className="btn btn-secondary" onClick={onLogout} style={{ marginLeft: '10px' }}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


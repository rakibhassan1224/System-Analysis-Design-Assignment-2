import { NavLink, useNavigate } from 'react-router-dom';
import Logo from './Logo';

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };

  const handleResetData = () => {
    if (confirm('Are you sure you want to reset all data to sample data?')) {
      localStorage.removeItem('hms_patients');
      localStorage.removeItem('hms_doctors');
      localStorage.removeItem('hms_appointments');
      window.location.reload();
    }
  };

  return (
    <aside className="sidebar">
      <Logo />
      <nav>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/patients">Patients</NavLink>
        <NavLink to="/doctors">Doctors</NavLink>
        <NavLink to="/appointments">Appointments</NavLink>
        <NavLink to="/reports">Reports</NavLink>
        <button className="sidebar-btn" onClick={handleResetData}>Reset Data</button>
        <a href="#" onClick={handleLogout}>Logout</a>
      </nav>
    </aside>
  );
}

export default Sidebar;

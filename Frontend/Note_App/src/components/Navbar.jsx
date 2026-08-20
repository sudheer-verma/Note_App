import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        My Notes
      </Link>

      <button className="primary-btn" onClick={() => navigate('/create')}>
        + Create Note
      </button>
    </nav>
  );
}

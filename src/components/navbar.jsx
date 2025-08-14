import logo from '../assets/images/logo.png';
import { NavLink } from 'react-router-dom';

const navbar = () => {
  const linkClass = ({ isActive }) =>
                  isActive
                    ? {
                        color: 'white',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        textDecoration: 'none',
                        backgroundColor: 'black'
                      }
                    : {
                        color: 'white',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        textDecoration: 'none'
                      }


  return    (
       <nav className="navigation" style={{ backgroundColor: '#4338ca', borderBottom: '1px solid #3730a3', padding: '0', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div className="nav-container" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px', position: 'relative' }}>
          <div className="nav-content" style={{ display: 'flex', height: '80px', alignItems: 'center', justifyContent: 'space-between' }}>
            
            <NavLink className="logo-section" style={{ display: 'flex', alignItems: 'center' }} to='/'>
              <img src={logo} alt="React Jobs" className="logo-image" style={{ height: '40px', width: 'auto', marginRight: '8px' }} />
              <span className="logo" style={{ color: 'white', fontSize: '24px', fontWeight: 'bold', textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}
              >
                React Jobs
                </span>
              
            </NavLink>
            
            <div className="nav-links" style={{ display: 'flex', gap: '8px' }}>
              <NavLink
                to="/"
                style={linkClass}
              >
                Home
              </NavLink>

              <NavLink to="/jobs" 
              style={linkClass}
              >
                Jobs
              </NavLink>

              <NavLink 
              to="/add-job" 
              style={linkClass}
              >
              Add Job
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
  );
};
export default navbar;
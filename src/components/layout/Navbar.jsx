
import { Search, Bell } from 'lucide-react';
import { useLocation } from 'react-router-dom';

// Navbar component displays current page information and user actions
const Navbar = () => {
  const location = useLocation();

  // Define page titles according to current routes
  const pageTitles = {
    '/': 'Dashboard',
    '/transactions': 'Transactions',
    '/investments': 'Investments',
    '/categories': 'Categories',
    '/settings': 'Settings',
  };

  // Get title for the current page
  const title = pageTitles[location.pathname] || 'Dashboard';

  return (
    <header className="navbar">

      {/* Current page heading */}
      <div className="navbar-heading">
        <h1>{title}</h1>
      </div>

      {/* Navbar action buttons and user profile */}
      <div className="navbar-actions">

        {/* Search button */}
        <button className="icon-button" aria-label="Search">
          <Search size={20} />
        </button>

        {/* Notification button */}
        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        {/* User profile section */}
        <div className="profile">

          {/* User avatar */}
          <div className="profile-avatar">A</div>

          {/* User information */}
          <div className="profile-info">
            <strong>Anshu</strong>
            <span>Personal Account</span>
          </div>

        </div>
      </div>
    </header>
  );
};

// Export Navbar component
export default Navbar;
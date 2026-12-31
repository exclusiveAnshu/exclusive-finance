
import { NavLink } from 'react-router-dom';

// Import icons for sidebar navigation
import {
  LayoutDashboard,
  ArrowLeftRight,
  TrendingUp,
  Tags,
  Settings,
} from 'lucide-react';

// Sidebar component
const Sidebar = () => {

  // Store navigation items in an array
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Transactions', path: '/transactions', icon: ArrowLeftRight },
    { name: 'Investments', path: '/investments', icon: TrendingUp },
    { name: 'Categories', path: '/categories', icon: Tags },
  ];

  // Store settings separately for the bottom section
  const bottomItems = [
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="sidebar">

      {/* Sidebar brand section */}
      <div className="sidebar-brand">

        {/* Brand icon */}
        <div className="brand-icon">
          <LayoutDashboard size={20} />
        </div>

        {/* Brand name */}
        <h2>Exclusive</h2>
      </div>

      {/* Main navigation section */}
      <nav className="sidebar-nav">

        {/* Navigation section label */}
        <p className="nav-label">MENU</p>

        {/* Generate navigation links dynamically */}
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              {/* Navigation icon */}
              <Icon size={20} />

              {/* Navigation title */}
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom navigation section */}
      <div className="sidebar-bottom">

        {/* Generate bottom navigation links */}
        {bottomItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              {/* Navigation icon */}
              <Icon size={20} />

              {/* Navigation title */}
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>

    </aside>
  );
};

// Export Sidebar component
export default Sidebar;

// Import application-wide dashboard styles
import './App.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import layout and dashboard page
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard';

// Temporary pages until we build their functionality
const PlaceholderPage = ({ title }) => {
  return (
    <section className="dashboard-page">
      <h2>{title}</h2>
      <p>This section is under development.</p>
    </section>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />

          <Route
            path="/transactions"
            element={<PlaceholderPage title="Transactions" />}
          />

          <Route
            path="/investments"
            element={<PlaceholderPage title="Investments" />}
          />

          <Route
            path="/categories"
            element={<PlaceholderPage title="Categories" />}
          />

          <Route
            path="/settings"
            element={<PlaceholderPage title="Settings" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;

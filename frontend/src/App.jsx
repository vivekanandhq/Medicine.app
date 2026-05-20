import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import CrudPage from './components/CrudPage';
import { useCrud } from './hooks/useCrud';
import './App.css';

// Placeholder for Dashboard
const Dashboard = () => (
  <div className="page">
    <h1>Dashboard</h1>
    <p>Welcome to the Medicine Management System.</p>
    <div className="stats-grid" style={{ marginTop: '20px' }}>
      <div className="stat-card">
        <div className="stat-icon">💊</div>
        <div className="stat-label">Total Drugs</div>
        <div className="stat-value">--</div>
      </div>
      <div className="stat-card">
        <div className="stat-icon">🏭</div>
        <div className="stat-label">Manufacturers</div>
        <div className="stat-value">--</div>
      </div>
      <div className="stat-card">
        <div className="stat-icon">📦</div>
        <div className="stat-label">Low Stock</div>
        <div className="stat-value">--</div>
      </div>
    </div>
  </div>
);

function App() {
  // Drugs CRUD setup
  const drugsCrud = useCrud('/drugs');
  
  const drugColumns = [
    { key: 'chemical_name', label: 'Chemical Name' },
    { key: 'drug_class', label: 'Class' },
    { key: 'schedule_class', label: 'Schedule' },
    { key: 'is_controlled', label: 'Controlled', render: (val) => val ? '✅' : '❌' }
  ];

  const drugFields = [
    { name: 'chemical_name', label: 'Chemical Name', required: true },
    { name: 'iupac_name', label: 'IUPAC Name' },
    { name: 'drug_class', label: 'Drug Class' },
    { name: 'schedule_class', label: 'Schedule Class' },
    { name: 'is_controlled', label: 'Is Controlled', type: 'checkbox' },
    { name: 'mechanism', label: 'Mechanism', type: 'textarea' }
  ];

  const defaultDrug = {
    chemical_name: '',
    iupac_name: '',
    drug_class: '',
    schedule_class: '',
    is_controlled: false,
    mechanism: ''
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <header className="topbar">
          <div className="topbar-title">Medicine Management</div>
          <div className="topbar-badge">Admin Panel</div>
        </header>
        
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route 
            path="/drugs" 
            element={
              <CrudPage 
                title="Drugs" 
                entityName="Drug"
                idKey="drug_id"
                columns={drugColumns}
                fields={drugFields}
                defaultForm={defaultDrug}
                {...drugsCrud}
              />
            } 
          />
          {/* Add other routes similarly */}
          <Route path="*" element={<div className="page"><h1>404</h1><p>Page not found or still under construction.</p></div>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

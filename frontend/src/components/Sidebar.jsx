import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Dashboard', to: '/', icon: '🏠', end: true },
  { section: 'Formulary' },
  { label: 'Drugs', to: '/drugs', icon: '🧪' },
  { label: 'Formulas', to: '/formulas', icon: '⚗️' },
  { label: 'Compositions', to: '/compositions', icon: '🔬' },
  { section: 'Commercial' },
  { label: 'Manufacturers', to: '/manufacturers', icon: '🏭' },
  { label: 'Products', to: '/products', icon: '💊' },
  { label: 'Batches', to: '/batches', icon: '📦' },
  { section: 'Inventory' },
  { label: 'Locations', to: '/locations', icon: '📍' },
  { label: 'Stock', to: '/stock', icon: '📊' },
  { section: 'Clinical' },
  { label: 'Patients', to: '/patients', icon: '🧑‍⚕️' },
  { label: 'Doctors', to: '/doctors', icon: '👨‍⚕️' },
  { label: 'Prescriptions', to: '/prescriptions', icon: '📋' },
  { label: 'Rx Items', to: '/prescription-items', icon: '💉' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar" role="navigation" aria-label="Main navigation">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon" aria-hidden="true">💊</div>
        <div>
          <div className="sidebar-logo-text">MediCRUD</div>
          <div className="sidebar-logo-sub">Medicine Database</div>
        </div>
      </div>
      <nav>
        {navItems.map((item, i) =>
          item.section ? (
            <div className="sidebar-section-title" key={i}>{item.section}</div>
          ) : (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
              aria-label={item.label}
            >
              <span className="icon" aria-hidden="true">{item.icon}</span>
              {item.label}
            </NavLink>
          )
        )}
      </nav>
      <div className="sidebar-footer">Medicine CRUD v1.0</div>
    </aside>
  );
}

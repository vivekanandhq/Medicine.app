import { useState } from 'react';

export default function DataTable({ columns, rows, onEdit, onDelete, loading, entityName }) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = rows.filter(row =>
    columns.some(col => {
      const val = row[col.key];
      return val != null && String(val).toLowerCase().includes(search.toLowerCase());
    })
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const handleSearch = (e) => { setSearch(e.target.value); setPage(1); };

  if (loading) {
    return (
      <div className="card">
        <div className="loading-state">
          <div className="spinner" role="status" aria-label="Loading" />
          <p>Loading {entityName}…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-toolbar">
        <input
          type="search"
          className="search-input"
          placeholder={`Search ${entityName}…`}
          value={search}
          onChange={handleSearch}
          aria-label={`Search ${entityName}`}
          id={`search-${entityName}`}
        />
        <span className="badge badge-gray" aria-live="polite">
          {filtered.length} record{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="table-wrapper">
        <table role="table" aria-label={`${entityName} table`}>
          <thead>
            <tr>
              {columns.map(col => (
                <th key={col.key} scope="col">{col.label}</th>
              ))}
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1}>
                  <div className="empty-state">
                    <div className="icon" aria-hidden="true">🔍</div>
                    <p>No {entityName} found.</p>
                  </div>
                </td>
              </tr>
            ) : paged.map((row, i) => (
              <tr key={row.id ?? i}>
                {columns.map(col => (
                  <td key={col.key}>
                    {col.render ? col.render(row[col.key], row) : (row[col.key] ?? <span style={{color:'#94a3b8'}}>—</span>)}
                  </td>
                ))}
                <td>
                  <div className="actions-cell">
                    <button
                      className="btn btn-edit"
                      onClick={() => onEdit(row)}
                      aria-label={`Edit record`}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => onDelete(row)}
                      aria-label={`Delete record`}
                    >
                      🗑 Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length > perPage && (
        <div className="table-footer">
          <span>Page {page} of {totalPages}</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              className="btn btn-edit btn-sm"
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              aria-label="Previous page"
            >← Prev</button>
            <button
              className="btn btn-edit btn-sm"
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              aria-label="Next page"
            >Next →</button>
          </div>
        </div>
      )}
    </div>
  );
}

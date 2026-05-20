import { useState, useCallback } from 'react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';

/**
 * Generic CRUD page that wraps DataTable + Modal.
 * Props:
 *  - title, description, entityName
 *  - idKey: primary key field name
 *  - columns: [{key, label, render?}]
 *  - fields: modal form fields
 *  - defaultForm: default empty form values
 *  - rows, loading, create, update, remove, setError, error
 */
export default function CrudPage({
  title, description, entityName, idKey,
  columns, fields, defaultForm,
  rows, loading, create, update, remove, error, setError,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [formData, setFormData] = useState(defaultForm);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const openCreate = () => {
    setEditRow(null);
    setFormData(defaultForm);
    setError('');
    setModalOpen(true);
  };

  const openEdit = useCallback((row) => {
    setEditRow(row);
    // Map row values into form, only keys present in defaultForm
    const mapped = {};
    Object.keys(defaultForm).forEach(k => {
      let val = row[k];
      // Format dates for input[type=date]
      if (val && typeof val === 'string' && val.match(/^\d{4}-\d{2}-\d{2}T/)) {
        val = val.split('T')[0];
      }
      mapped[k] = val ?? '';
    });
    setFormData(mapped);
    setError('');
    setModalOpen(true);
  }, [defaultForm]);

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editRow) {
        await update(editRow[idKey], formData);
      } else {
        await create(formData);
      }
      setModalOpen(false);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'An error occurred');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (row) => {
    if (!window.confirm(`Delete this ${entityName}? This cannot be undone.`)) return;
    try {
      await remove(row[idKey]);
    } catch (err) {
      alert(err.response?.data?.error || 'Delete failed — record may have dependents.');
    }
  };

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        <button className="btn btn-primary" onClick={openCreate} id={`add-${entityName}`}>
          + Add {entityName}
        </button>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        onEdit={openEdit}
        onDelete={handleDelete}
        loading={loading}
        entityName={entityName}
      />

      <Modal
        isOpen={modalOpen}
        title={editRow ? `Edit ${entityName}` : `Add ${entityName}`}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        fields={fields}
        formData={formData}
        onChange={handleChange}
        loading={saving}
        error={error}
      />
    </main>
  );
}

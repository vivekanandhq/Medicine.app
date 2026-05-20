import { useEffect, useRef } from 'react';

export default function Modal({ isOpen, title, onClose, onSubmit, fields, formData, onChange, loading, error }) {
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => firstInputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal">
        <div className="modal-header">
          <h2 id="modal-title">{title}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close dialog">✕</button>
        </div>

        <form onSubmit={onSubmit} noValidate>
          <div className="modal-body">
            {error && <div className="alert alert-error" role="alert">{error}</div>}

            <div className="form-grid">
              {fields.map((field, i) => (
                <div key={field.name} className={`form-group ${field.fullWidth ? '' : ''}`}>
                  {field.type === 'checkbox' ? (
                    <div className="form-check">
                      <input
                        type="checkbox"
                        id={`field-${field.name}`}
                        name={field.name}
                        checked={!!formData[field.name]}
                        onChange={onChange}
                        ref={i === 0 ? firstInputRef : null}
                      />
                      <label htmlFor={`field-${field.name}`}>{field.label}</label>
                    </div>
                  ) : (
                    <>
                      <label htmlFor={`field-${field.name}`}>
                        {field.label}{field.required && <span aria-hidden="true" style={{color:'var(--color-danger)'}}> *</span>}
                      </label>
                      {field.type === 'textarea' ? (
                        <textarea
                          id={`field-${field.name}`}
                          name={field.name}
                          className="form-control form-control-textarea"
                          value={formData[field.name] ?? ''}
                          onChange={onChange}
                          required={field.required}
                          placeholder={field.placeholder || ''}
                          ref={i === 0 ? firstInputRef : null}
                          aria-required={field.required}
                        />
                      ) : field.type === 'select' ? (
                        <select
                          id={`field-${field.name}`}
                          name={field.name}
                          className="form-control"
                          value={formData[field.name] ?? ''}
                          onChange={onChange}
                          required={field.required}
                          ref={i === 0 ? firstInputRef : null}
                          aria-required={field.required}
                        >
                          <option value="">— Select —</option>
                          {field.options?.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={`field-${field.name}`}
                          type={field.type || 'text'}
                          name={field.name}
                          className="form-control"
                          value={formData[field.name] ?? ''}
                          onChange={onChange}
                          required={field.required}
                          placeholder={field.placeholder || ''}
                          step={field.step}
                          min={field.min}
                          ref={i === 0 ? firstInputRef : null}
                          aria-required={field.required}
                        />
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-cancel" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '⏳ Saving…' : '💾 Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import { useState, useEffect, useCallback } from 'react'
import { loadCodigosFormato, saveCodigoFormato } from '../lib/codigosFormato'
import { codigoFormato } from '../lib/formatos/shared'
import { toast } from '../lib/toast'
import { SkeletonList } from './Skeleton'
import AuditStamp from './AuditStamp'
import Icon from './Icon'

// Catálogos → Códigos de formato (solo admin web). Lista los documentos
// generados de la app con su código oficial; el admin lo cambia si algún día
// cambia la nomenclatura. Ver lib/codigosFormato.js.
export default function CodigosFormatoSection({ cooperative, documentos }) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [editing, setEditing] = useState(null)
  const [value, setValue] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setLoadError(false)
    try {
      setRows(await loadCodigosFormato(cooperative))
    } catch (err) {
      console.error('loadCodigosFormato', err)
      setLoadError(true)
    } finally {
      setLoading(false)
    }
  }, [cooperative])

  useEffect(() => { load() }, [load])

  const openEdit = (doc) => {
    setEditing(doc)
    setValue(codigoFormato(cooperative, doc.key) ?? '')
    setError('')
  }

  const close = () => { setEditing(null); setError('') }

  const handleSave = async () => {
    setSaving(true)
    setError('')
    try {
      setRows(await saveCodigoFormato(cooperative, editing.key, value))
      toast.success('Código guardado')
      setEditing(null)
    } catch (err) {
      console.error('saveCodigoFormato', err)
      setError('No se pudo guardar el código. Intente de nuevo.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <SkeletonList />
  if (loadError) {
    return (
      <div className="catalog-error">
        <Icon name="alertTriangle" size={16} />
        <span style={{ flex: 1 }}>No se pudo cargar esta lista. Revise la conexión e intente de nuevo.</span>
        <button className="btn small danger" onClick={load}>Reintentar</button>
      </div>
    )
  }

  const rowByKey = Object.fromEntries(rows.map(r => [r.doc_key, r]))

  return (
    <>
      <div className="catalog-list">
        {documentos.map(doc => {
          const codigo = codigoFormato(cooperative, doc.key)
          return (
            <div key={doc.key} className="catalog-row">
              <div className="catalog-row-main">
                <div className="catalog-row-title">
                  <strong>{doc.label}</strong>
                  <AuditStamp row={rowByKey[doc.key]} />
                </div>
                <div className="muted small" style={codigo ? { fontFamily: 'monospace' } : undefined}>{codigo ?? 'Sin código'}</div>
              </div>
              <div className="catalog-row-actions">
                <button className="btn small outline" onClick={() => openEdit(doc)}>Editar</button>
              </div>
            </div>
          )
        })}
      </div>

      {editing && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-body">
              <h3 style={{ margin: '0 0 16px' }}>{editing.label}</h3>
              <div className="field">
                <label>Código</label>
                <input
                  type="text"
                  value={value}
                  onChange={e => setValue(e.target.value)}
                  autoFocus
                />
              </div>
              {error && <p style={{ color: 'var(--danger)', fontSize: 14, margin: '4px 0' }}>{error}</p>}
            </div>
            <div className="modal-actions">
              <button className="btn small" onClick={close} disabled={saving}>Cancelar</button>
              <button className="btn small primary" onClick={handleSave} disabled={saving}>
                {saving ? 'Guardando...' : 'Guardar cambios'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

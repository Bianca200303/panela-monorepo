import { useState, useEffect } from 'react'
import { quickDocLabel } from '../lib/formatos/shared'
import { downloadPdfDocument } from '../lib/pdfDownload'
import { trackAction } from '../lib/usage'
import DateInput from './DateInput'

// Emisión de un control por rango de fechas, SIN orden (punto 25 de
// Oportunidades de mejora nov 2026): los controles que se registran por
// fecha/mes en Controles (higiene, limpieza, cloro, plagas...) no dependen de
// ninguna orden, así que deben poder emitirse en cualquier momento. Mismo
// documento que sale desde "Documentos" de la orden (misma entrada de
// QUICK_DOCS), solo que los datos se piden con doc.fetchPorRango(rango).
//
// Sin orden, el documento se arma con un "pseudo-orden" { periodo }: los
// formatos muestran Ref./Cliente en blanco (—) y el nombre de archivo usa el
// período en lugar de contenedor/orden (ver docFileId en shared.js).

function hoyISO() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default function EmitirControlModal({ doc, onClose }) {
  const [desde, setDesde] = useState(() => `${hoyISO().slice(0, 8)}01`)
  const [hasta, setHasta] = useState(hoyISO)
  const [docData, setDocData] = useState(null)
  const [firmantes, setFirmantes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  const [pdfGenerating, setPdfGenerating] = useState(false)

  const rangoError = desde && hasta && desde > hasta ? 'La fecha "Desde" no puede ser posterior a "Hasta".' : ''
  const rangoValido = !!desde && !!hasta && !rangoError
  const pseudoOrder = { periodo: `${desde} a ${hasta}` }

  useEffect(() => {
    if (!rangoValido) { setDocData(null); return }
    let cancelled = false
    setLoading(true)
    setError('')
    doc.fetchPorRango({ desde, hasta })
      .then(data => { if (!cancelled) setDocData(data) })
      .catch(err => { if (!cancelled) setError(err.message) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [doc, desde, hasta, rangoValido])

  const addFirmante    = () => setFirmantes(prev => [...prev, { nombre: '', cargo: '' }])
  const updateFirmante = (i, field, value) => setFirmantes(prev => prev.map((f, idx) => idx === i ? { ...f, [field]: value } : f))
  const removeFirmante = (i) => setFirmantes(prev => prev.filter((_, idx) => idx !== i))

  const listo = rangoValido && !loading && !!docData

  const handlePdf = async () => {
    setPdfGenerating(true)
    try {
      await downloadPdfDocument(doc.buildPdfHtml(pseudoOrder, null, docData, firmantes))
      trackAction('descargar_documento', `${doc.key} pdf sin orden`)
    } catch (err) {
      setError(err.message)
    } finally {
      setPdfGenerating(false)
    }
  }

  const handleExcel = () => {
    doc.buildExcel(pseudoOrder, null, docData)
    trackAction('descargar_documento', `${doc.key} excel sin orden`)
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-body">
          <h3 style={{ margin: '0 0 16px' }}>{quickDocLabel(doc, null)}</h3>

          <div className="grid two" style={{ gap: 8, marginBottom: 14 }}>
            <div className="field" style={{ margin: 0 }}>
              <label>Desde</label>
              <DateInput value={desde} onChange={e => setDesde(e.target.value)} />
            </div>
            <div className="field" style={{ margin: 0 }}>
              <label>Hasta</label>
              <DateInput value={hasta} onChange={e => setHasta(e.target.value)} />
            </div>
            {rangoError && <span className="field-error" style={{ gridColumn: '1 / -1' }}>{rangoError}</span>}
          </div>

          {doc.needsFirmantes && (
            <div className="card" style={{ marginBottom: 14, padding: '12px 14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>Firmantes</div>
                <button className="btn small outline" onClick={addFirmante}>+ Agregar</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {firmantes.map((f, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <input
                      type="text" placeholder="Nombre completo" value={f.nombre}
                      style={{ flex: 2, fontSize: 12, padding: '4px 8px' }}
                      onChange={e => updateFirmante(idx, 'nombre', e.target.value)}
                    />
                    <input
                      type="text" placeholder="Cargo" value={f.cargo}
                      style={{ flex: 2, fontSize: 12, padding: '4px 8px' }}
                      onChange={e => updateFirmante(idx, 'cargo', e.target.value)}
                    />
                    <button
                      onClick={() => removeFirmante(idx)}
                      style={{ padding: '3px 8px', borderRadius: 6, border: 'none', cursor: 'pointer', background: '#fee2e2', color: '#dc2626', fontWeight: 700 }}
                    >✕</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {loading && <p className="muted small">Cargando datos...</p>}
          {error && <p style={{ color: '#dc2626', fontSize: 14, margin: '4px 0' }}>{error}</p>}

          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn outline" onClick={() => setShowPreview(v => !v)} disabled={!listo}>{showPreview ? 'Ocultar vista previa' : 'Ver'}</button>
            <button className="btn primary" onClick={handlePdf} disabled={!listo || pdfGenerating}>{pdfGenerating ? 'Generando...' : 'Descargar PDF'}</button>
            <button className="btn outline" onClick={handleExcel} disabled={!listo}>Descargar Excel</button>
          </div>

          {showPreview && listo && (
            <iframe
              title={quickDocLabel(doc, null)}
              srcDoc={doc.buildPdfHtml(pseudoOrder, null, docData, firmantes)}
              style={{ width: '100%', height: 500, marginTop: 12, border: '1px solid var(--border)', borderRadius: 8, background: '#fff' }}
            />
          )}
        </div>
        <div className="modal-actions">
          <button className="btn small" onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </div>
  )
}

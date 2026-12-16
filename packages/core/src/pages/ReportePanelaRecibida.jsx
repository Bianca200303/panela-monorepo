import { useState, useEffect, useMemo } from 'react'
import { supabase } from '../lib/supabase'
import { useCooperative } from '../lib/cooperativeContext'
import { CERT_OPTIONS, certTokens } from '../lib/certStatus'
import SearchFilterBar from '../components/SearchFilterBar'
import { SkeletonList } from '../components/Skeleton'
import ErrorState from '../components/ErrorState'

// Reporte de panela recibida: una fila por lote recepcionado (exit_reception_items),
// filtrable por fecha de recepción, GR, módulo, productor y certificación, con
// totales de kg al pie. Solo en pantalla.

function localDay(ts) {
  if (!ts) return ''
  const d = new Date(ts)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function formatDay(day) {
  if (!day) return '—'
  const [y, m, d] = day.split('-')
  return `${d}/${m}/${y}`
}

const kg = n => Number(n ?? 0).toLocaleString('es-PE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export default function ReportePanelaRecibida() {
  const COOPERATIVE = useCooperative()
  const showCert = !!COOPERATIVE?.features?.certificacion

  const [rows,    setRows]    = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')

  const [search,      setSearch]      = useState('')
  const [dateFrom,    setDateFrom]    = useState('')
  const [dateTo,      setDateTo]      = useState('')
  const [activeRange, setActiveRange] = useState(null)
  const [modulo,      setModulo]      = useState('')
  const [cert,        setCert]        = useState('')

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setError('')
    const { data, error: err } = await supabase
      .from('exit_receptions')
      .select(`
        id, received_at,
        exit_registrations ( document_number, exit_code ),
        exit_reception_items (
          id, quantity_kg_sent, quantity_kg_received, cert_status,
          exit_items (
            item_document_number, bags_count,
            production_batches (
              batch_code,
              plots ( code ),
              producers ( first_name, last_name, dni, coop_modules ( name ) )
            )
          )
        )
      `)
      .eq('cooperative_id', COOPERATIVE.id)
    if (err) { setError(err.message); setLoading(false); return }

    const flat = []
    for (const r of data ?? []) {
      for (const ri of r.exit_reception_items ?? []) {
        const pb   = ri.exit_items?.production_batches
        const prod = pb?.producers
        flat.push({
          id:          ri.id,
          day:         localDay(r.received_at),
          gr:          r.exit_registrations?.document_number ?? '',
          comprobante: ri.exit_items?.item_document_number ?? pb?.batch_code ?? '',
          productor:   prod ? `${prod.first_name} ${prod.last_name}` : '',
          dni:         prod?.dni ?? '',
          modulo:      prod?.coop_modules?.name ?? '',
          parcela:     pb?.plots?.code ?? '',
          sacos:       Number(ri.exit_items?.bags_count ?? 0),
          enviado:     Number(ri.quantity_kg_sent ?? 0),
          recibido:    Number(ri.quantity_kg_received ?? 0),
          cert:        ri.cert_status ?? '',
        })
      }
    }
    flat.sort((a, b) => b.day.localeCompare(a.day) || a.gr.localeCompare(b.gr))
    setRows(flat)
    setLoading(false)
  }

  const modulos = useMemo(() => [...new Set(rows.map(r => r.modulo).filter(Boolean))].sort(), [rows])

  function matchesCert(r) {
    if (!cert) return true
    const tokens = certTokens(r.cert)
    if (cert === '__none') return tokens.length === 0
    if (cert === '__otro') return tokens.some(t => !CERT_OPTIONS.includes(t))
    return tokens.includes(cert)
  }

  const filtered = useMemo(() => rows.filter(r => {
    if (dateFrom && r.day < dateFrom) return false
    if (dateTo   && r.day > dateTo)   return false
    if (modulo   && r.modulo !== modulo) return false
    if (!matchesCert(r)) return false
    const q = search.trim().toLowerCase()
    if (q && ![r.gr, r.comprobante, r.productor, r.dni, r.parcela].join(' ').toLowerCase().includes(q)) return false
    return true
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [rows, dateFrom, dateTo, modulo, cert, search])

  const totals = useMemo(() => filtered.reduce((t, r) => ({
    sacos:    t.sacos + r.sacos,
    enviado:  t.enviado + r.enviado,
    recibido: t.recibido + r.recibido,
  }), { sacos: 0, enviado: 0, recibido: 0 }), [filtered])
  const totalGr  = new Set(filtered.map(r => r.gr || `sin-gr-${r.day}`)).size
  const totalDif = totals.recibido - totals.enviado

  function setQuickRange(days) {
    setActiveRange(days)
    if (days === null) { setDateFrom(''); setDateTo(''); return }
    const to = new Date()
    const from = new Date(to)
    from.setDate(from.getDate() - days)
    setDateFrom(localDay(from))
    setDateTo(localDay(to))
  }

  const filtersActive = search.trim() !== '' || dateFrom !== '' || dateTo !== '' || modulo !== '' || cert !== ''
  const colCount = showCert ? 11 : 10

  return (
    <div>
      <SearchFilterBar
        search={search} onSearchChange={setSearch}
        searchPlaceholder="GR, comprobante, productor, DNI, parcela..."
        dateFrom={dateFrom} onDateFromChange={v => { setDateFrom(v); setActiveRange(null) }}
        dateTo={dateTo} onDateToChange={v => { setDateTo(v); setActiveRange(null) }}
        quickRanges={[{ days: 0, label: 'Hoy' }, { days: 7, label: '7 días' }, { days: 30, label: '30 días' }]}
        activeRange={activeRange} onQuickRange={setQuickRange}
        filtersActive={filtersActive}
        onClear={() => { setSearch(''); setModulo(''); setCert(''); setQuickRange(null) }}
      >
        <div className="search-date-wrap">
          <label>Módulo</label>
          <select value={modulo} onChange={e => setModulo(e.target.value)}>
            <option value="">Todos</option>
            {modulos.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        {showCert && (
          <div className="search-date-wrap">
            <label>Certificación</label>
            <select value={cert} onChange={e => setCert(e.target.value)}>
              <option value="">Todas</option>
              {CERT_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
              <option value="__otro">Otro</option>
              <option value="__none">Sin certificación</option>
            </select>
          </div>
        )}
      </SearchFilterBar>

      {loading ? (
        <SkeletonList count={3} />
      ) : error ? (
        <ErrorState message="No se pudo cargar la panela recibida. Revise la conexión e intente de nuevo." onRetry={load} />
      ) : (
        <div className="card">
          <div style={{ display: 'flex', gap: 20, marginBottom: 12, padding: '8px 0', borderBottom: '1px solid var(--border)', flexWrap: 'wrap', fontSize: 13 }}>
            <div><strong style={{ fontSize: 18, color: 'var(--primary)' }}>{kg(totals.recibido)}</strong> kg recibidos</div>
            <div><strong style={{ fontSize: 18 }}>{totalGr}</strong> GR</div>
            <div><strong style={{ fontSize: 18 }}>{filtered.length}</strong> lotes</div>
            <div><strong style={{ fontSize: 18 }}>{totals.sacos}</strong> sacos</div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="table small">
              <thead>
                <tr>
                  <th>F. recepción</th>
                  <th>GR</th>
                  <th>Comprobante</th>
                  <th>Productor</th>
                  <th>DNI</th>
                  <th>Módulo</th>
                  <th>Parcela</th>
                  {showCert && <th>Certificación</th>}
                  <th style={{ textAlign: 'right' }}>Sacos</th>
                  <th style={{ textAlign: 'right' }}>Enviado (kg)</th>
                  <th style={{ textAlign: 'right' }}>Recibido (kg)</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr><td colSpan={colCount} className="muted" style={{ textAlign: 'center', padding: 20 }}>
                    {filtersActive ? 'Ninguna recepción coincide con el filtro.' : 'Aún no hay recepciones.'}
                  </td></tr>
                )}
                {filtered.map(r => {
                  const dif = r.recibido - r.enviado
                  return (
                    <tr key={r.id}>
                      <td>{formatDay(r.day)}</td>
                      <td>{r.gr ? <strong>{r.gr}</strong> : <span style={{ color: 'var(--warning)' }}>Sin GR</span>}</td>
                      <td style={{ fontFamily: 'monospace' }}>{r.comprobante || '—'}</td>
                      <td>{r.productor || '—'}</td>
                      <td>{r.dni || '—'}</td>
                      <td>{r.modulo || '—'}</td>
                      <td>{r.parcela || '—'}</td>
                      {showCert && <td>{r.cert || '—'}</td>}
                      <td style={{ textAlign: 'right' }}>{r.sacos || '—'}</td>
                      <td style={{ textAlign: 'right' }}>{kg(r.enviado)}</td>
                      <td style={{ textAlign: 'right', fontWeight: dif !== 0 ? 700 : 400, color: dif !== 0 ? 'var(--warning-strong)' : undefined }}>
                        {kg(r.recibido)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
              {filtered.length > 0 && (
                <tfoot>
                  <tr style={{ fontWeight: 700, borderTop: '2px solid var(--primary)' }}>
                    <td colSpan={colCount - 3}>
                      Total
                      {totalDif !== 0 && (
                        <span style={{ marginLeft: 12, color: 'var(--warning-strong)' }}>
                          {totalDif > 0 ? 'Sobran ' : 'Faltan '}{kg(Math.abs(totalDif))} kg
                        </span>
                      )}
                    </td>
                    <td style={{ textAlign: 'right' }}>{totals.sacos}</td>
                    <td style={{ textAlign: 'right' }}>{kg(totals.enviado)}</td>
                    <td style={{ textAlign: 'right' }}>{kg(totals.recibido)}</td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

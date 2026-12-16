import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { COOPERATIVE } from '../lib/config'
import HigienePage from './HigienePage'
import LimpiezaAmbientesPage from './LimpiezaAmbientesPage'
import LimpiezaEquiposPage from './LimpiezaEquiposPage'
import VerificacionLimpiezaPage from '@panela/core/pages/VerificacionLimpiezaPage'
import CloroResidualPage from './CloroResidualPage'
import ControlPlagasPage from './ControlPlagasPage'
import EmitirControlModal from '@panela/core/components/EmitirControlModal'
import { QUICK_DOCS } from '../lib/formatos'

// Hub de "Controles SIG" -- ver comentario largo original en el
// ControlesPage.jsx compartido (web-react/src/pages/, todavía existe ahí
// hasta que el resto de bucket 3 se termine de migrar). Esta es la copia
// SOLO Norandino: se sacaron las ramas/imports de los controles de CAES
// (HigienePersonalCaesPage, LimpiezaGeneralPage, CloroResidualCaesPage,
// ControlPlagasCaesPage, y los 5 tabs BPM/HYS de Fase 2 que no tienen
// equivalente acá) -- Norandino siempre usa su propia variante, no hace
// falta el ternario por feature flag.
// 5º elemento: key del documento en QUICK_DOCS que se emite desde la pestaña
// (botón "Emitir", por rango de fechas y sin orden -- punto 25).
const TABS = [
  ['higiene', 'Higiene', HigienePage, 'hys', 'control_salud_higiene_personal'],
  ['limpieza-ambientes', 'Limpieza Ambientes', LimpiezaAmbientesPage, 'hys', 'control_limpieza_ambientes'],
  ['limpieza-equipos', 'Limpieza Equipos', LimpiezaEquiposPage, 'hys', 'control_limpieza_equipos'],
  ['verificacion-limpieza', COOPERATIVE?.features?.verificacionLimpiezaTab ?? 'Verificación Limpieza', VerificacionLimpiezaPage, 'hys', 'control_verificacion_limpieza'],
  ['cloro-residual', 'Cloro Residual', CloroResidualPage, 'hys', 'control_cloro_residual'],
  ['plagas', 'Control de Plagas', ControlPlagasPage, 'hys', 'control_plagas'],
]

const GROUP_LABELS = { bpm: 'BPM', hys: 'Higiene y Saneamiento' }

export default function ControlesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [tab, setTab] = useState(searchParams.get('tab') ?? TABS[0][0])
  const [emitirDoc, setEmitirDoc] = useState(null)

  function selectTab(value) {
    setTab(value)
    setSearchParams({ tab: value })
  }

  const activeTab = TABS.find(([v]) => v === tab) ?? TABS[0]
  const ActiveComponent = activeTab[2]
  const activeDoc = QUICK_DOCS.find(d => d.key === activeTab[4] && d.fetchPorRango)

  const tabButton = ([v, lbl]) => (
    <button key={v} className={`btn small ${tab === v ? 'primary' : 'outline'}`} onClick={() => selectTab(v)}>{lbl}</button>
  )

  return (
    <div>
      <div className="page-header">
        <h2>Controles de planta de envasado</h2>
        {activeDoc && <button className="btn primary" onClick={() => setEmitirDoc(activeDoc)}>Emitir</button>}
      </div>

      {['bpm', 'hys'].map(group => {
        const groupTabs = TABS.filter(t => t[3] === group)
        if (groupTabs.length === 0) return null
        return (
          <div key={group} style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 4 }}>
              {GROUP_LABELS[group]}
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {groupTabs.map(tabButton)}
            </div>
          </div>
        )
      })}

      <ActiveComponent />

      {emitirDoc && <EmitirControlModal doc={emitirDoc} onClose={() => setEmitirDoc(null)} />}
    </div>
  )
}

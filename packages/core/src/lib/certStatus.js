// Status de certificación de la recepción (solo Norandino,
// COOPERATIVE.features.certificacion): selección múltiple + "Otro" con texto
// libre. Se guarda en exit_reception_items.cert_status como texto separado por
// comas (los documentos lo leen tal cual); lo que no es una opción fija se
// interpreta como "Otro".
export const CERT_OPTIONS = ['Orgánico', 'Fair Trade', 'SPP']
export const EMPTY_CERT   = { selected: [], otro: false, otroText: '' }

export function certTokens(str) {
  return (str ?? '').split(',').map(t => t.trim()).filter(Boolean)
}

export function parseCertStatus(str) {
  const tokens   = certTokens(str)
  const selected = CERT_OPTIONS.filter(o => tokens.includes(o))
  const otros    = tokens.filter(t => !CERT_OPTIONS.includes(t) && t !== 'Otro')
  return { selected, otro: otros.length > 0 || tokens.includes('Otro'), otroText: otros.join(', ') }
}

export function buildCertStatus(cert) {
  const parts = CERT_OPTIONS.filter(o => cert.selected.includes(o))
  if (cert.otro && cert.otroText.trim()) parts.push(cert.otroText.trim())
  return parts.length ? parts.join(', ') : null
}

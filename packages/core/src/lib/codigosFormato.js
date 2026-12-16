import { supabase } from './supabase'
import { AUDIT_COLUMNS } from './audit'

// Códigos de formato editados por el admin (tabla document_format_codes).
// Se guardan en el mismo objeto de la cooperativa (cooperative.
// codigosFormatoEditados) para que los generadores de documentos, que son
// síncronos, los lean sin otra consulta: ver codigoFormato() en
// formatos/shared.js. Un documento sin fila usa el código por defecto de la
// app (cooperative.codigosFormato).

export async function loadCodigosFormato(cooperative) {
  const { data, error } = await supabase
    .from('document_format_codes')
    .select(`id, doc_key, codigo, ${AUDIT_COLUMNS}`)
    .eq('cooperative_id', cooperative.id)
  if (error) throw error
  cooperative.codigosFormatoEditados = Object.fromEntries((data ?? []).map(r => [r.doc_key, r.codigo]))
  return data ?? []
}

// Guarda el código de un documento. Si queda igual al de por defecto (o
// vacío), se borra la fila: el documento vuelve a usar el código de la app.
export async function saveCodigoFormato(cooperative, docKey, codigo) {
  const value = (codigo ?? '').trim()
  const porDefecto = cooperative.codigosFormato?.[docKey] ?? ''
  if (!value || value === porDefecto) {
    const { error } = await supabase
      .from('document_format_codes')
      .delete()
      .eq('cooperative_id', cooperative.id)
      .eq('doc_key', docKey)
    if (error) throw error
  } else {
    const { error } = await supabase
      .from('document_format_codes')
      .upsert(
        { cooperative_id: cooperative.id, doc_key: docKey, codigo: value, updated_at: new Date().toISOString() },
        { onConflict: 'cooperative_id,doc_key' },
      )
    if (error) throw error
  }
  return loadCodigosFormato(cooperative)
}

// Pantalla de carga al iniciar la app (mientras se valida la sesión): logo
// de la cooperativa centrado + barra de progreso indeterminada.
export default function SplashScreen({ logo, name }) {
  return (
    <div className="splash" role="status" aria-live="polite" aria-label="Cargando">
      {logo && <img className="splash-logo" src={logo} alt={name ?? ''} />}
      <div className="splash-bar" aria-hidden="true"><span /></div>
    </div>
  )
}

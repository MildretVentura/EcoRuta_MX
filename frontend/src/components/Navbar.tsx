import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white/80 backdrop-blur border-b border-green-200">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-green-700">🌿 EcoRuta MX</Link>
        <div className="flex gap-4 text-green-700">
          <NavLink to="/" className={({isActive})=>isActive? 'font-semibold' : ''}>Inicio</NavLink>
          <NavLink to="/mapa" className={({isActive})=>isActive? 'font-semibold' : ''}>Mapa</NavLink>
          <NavLink to="/impacto" className={({isActive})=>isActive? 'font-semibold' : ''}>Impacto</NavLink>
          <NavLink to="/eco-market" className={({isActive})=>isActive? 'font-semibold' : ''}>Eco Market</NavLink>
          <NavLink to="/perfil" className={({isActive})=>isActive? 'font-semibold' : ''}>Perfil</NavLink>
        </div>
      </div>
    </nav>
  )
}

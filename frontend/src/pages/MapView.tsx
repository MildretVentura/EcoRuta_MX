import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const experiences = [
  { id: 1, name: 'Sendero ecológico Tepoztlán', coords: [18.9869, -99.0959], community: 'Tepoztlán', impact: 'Alto' },
  { id: 2, name: 'Mercado agroecológico', coords: [18.9242, -99.2216], community: 'Cuernavaca', impact: 'Medio' },
]

export default function MapView() {
  return (
    <div className="h-[70vh] w-full rounded-xl overflow-hidden border border-green-200">
      <MapContainer center={[18.9, -99.1]} zoom={9} style={{ height: '100%', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
        {experiences.map((e) => (
          <Marker key={e.id} position={e.coords as any}>
            <Popup>
              <div className="text-green-800">
                <h3 className="font-semibold">{e.name}</h3>
                <p>Comunidad: {e.community}</p>
                <p>Impacto: {e.impact}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

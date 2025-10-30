import { Link } from 'react-router-dom'
import ExperienceCard from '../components/ExperienceCard'

export default function HomePage() {
  return (
    <div className="min-h-[70vh] flex flex-col">
      <header className="p-6 text-center">
        <h1 className="text-4xl font-bold text-green-700">🌿 EcoRuta MX</h1>
        <p className="text-green-600 mt-2 text-lg">Turismo sostenible, cultura viva y tecnología verde.</p>
      </header>
      <section className="flex-1 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-semibold mb-4">Explora experiencias responsables</h2>
        <Link to="/mapa" className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition">
          Ver mapa de rutas
        </Link>
      </section>
      <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <ExperienceCard title="Sendero ecológico Tepoztlán" description="Caminata guiada por comunidad local" community="Tepoztlán, Morelos" impactLevel="Alto" />
        <ExperienceCard title="Mercado agroecológico" description="Productores locales y consumo responsable" community="Cuernavaca, Morelos" impactLevel="Medio" />
        <ExperienceCard title="Taller de reforestación" description="Planta y adopta un árbol nativo" community="Huitzilac, Morelos" impactLevel="Alto" />
      </section>
    </div>
  )
}

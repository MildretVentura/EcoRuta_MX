type Props = {
  title: string
  description: string
  community: string
  impactLevel: 'Bajo' | 'Medio' | 'Alto'
}

export default function ExperienceCard({ title, description, community, impactLevel }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 hover:shadow-md transition">
      <h3 className="text-lg font-semibold text-green-800">{title}</h3>
      <p className="text-green-700 text-sm mt-1">{description}</p>
      <div className="flex items-center justify-between mt-3 text-sm">
        <span className="text-green-600">Comunidad: {community}</span>
        <span className="px-2 py-0.5 rounded-full text-white text-xs bg-green-600">Impacto {impactLevel}</span>
      </div>
      <button className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">Ver más</button>
    </div>
  )
}

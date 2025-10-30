export default function EcoMarket() {
  const items = [
    { id: 1, title: 'Descuento 20% en tour', eco: 100 },
    { id: 2, title: 'NFT Certificado Verde', eco: 250 },
    { id: 3, title: 'Acceso a experiencia premium', eco: 400 },
  ]

  return (
    <div>
      <h2 className="text-2xl font-semibold text-green-800 mb-4">Eco Market</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((i) => (
          <div key={i.id} className="bg-white p-4 rounded-xl border border-green-100">
            <h3 className="text-green-800 font-semibold">{i.title}</h3>
            <p className="text-sm text-green-700 mt-1">Costo: {i.eco} ECO</p>
            <button className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">Canjear</button>
          </div>
        ))}
      </div>
    </div>
  )
}

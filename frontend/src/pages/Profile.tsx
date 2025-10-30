import { useState } from 'react'
import { createWallet, getBalance } from '../services/stellarClient'

export default function Profile() {
  const [publicKey, setPublicKey] = useState<string>('')
  const [secret, setSecret] = useState<string>('')
  const [balances, setBalances] = useState<any[]>([])

  const handleCreate = async () => {
    const w = await createWallet()
    setPublicKey(w.publicKey)
    setSecret(w.secret)
  }

  const handleGetBalance = async () => {
    if (!publicKey) return
    const b = await getBalance(publicKey)
    setBalances(b || [])
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-green-800">Perfil</h2>
      <div className="bg-white p-4 rounded-xl border border-green-100">
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg" onClick={handleCreate}>Conectar / Crear Wallet</button>
        {publicKey && (
          <div className="mt-3 text-sm">
            <div><span className="font-semibold">Public Key:</span> {publicKey}</div>
            <div className="mt-1"><span className="font-semibold">Secret:</span> {secret}</div>
          </div>
        )}
        <div className="mt-4">
          <button className="bg-green-700 text-white px-4 py-2 rounded-lg" onClick={handleGetBalance}>Obtener Balance</button>
          <ul className="mt-2 text-sm">
            {balances.map((b: any, idx) => (
              <li key={idx}>{b.asset_type}: {b.balance}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

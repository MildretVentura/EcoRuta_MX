import { Keypair, Server } from 'stellar-sdk'

const server = new Server('https://horizon-testnet.stellar.org')

export async function createWallet() {
  const pair = Keypair.random()
  return {
    publicKey: pair.publicKey(),
    secret: pair.secret(),
  }
}

export async function getBalance(publicKey: string) {
  try {
    const account = await server.loadAccount(publicKey)
    return account.balances
  } catch (e) {
    console.error('Error al obtener balance:', e)
    return []
  }
}

// Interface: pode ser declarada de novo e as declarações se juntam
interface Config {
  theme: string
}

interface Config {
  language: string
}

const config: Config = { theme: 'dark', language: 'pt-BR' }

// Type: aceita union, que a interface não aceita
type Answer = 'yes' | 'no'

// Type: combina tipos com &
type WithId = { id: number }
type Product = WithId & { name: string; price: number }

const product: Product = { id: 1, name: 'Caderno', price: 25 }
const answer: Answer = 'yes'

console.log(config, product, answer)

export {}

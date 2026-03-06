import type { Pokemon } from '../types'

interface Props {
  pokemon: Pokemon
}

export default function PokemonCard({ pokemon }: Props) {
  return (
    <div>
      <h2>{pokemon.name.toUpperCase()}</h2>
      <img src={pokemon.imageUrl} alt={pokemon.name} width="150" />
      <p>Height: {pokemon.height}</p>
      <p>Weight: {pokemon.weight}</p>
    </div>
  )
}
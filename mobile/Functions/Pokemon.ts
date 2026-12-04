export function  getPokemonArtwork (id: number):string {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}


export function getPokemonId (url: string):number {
    return parseInt(url.split("/").at(-2)!, 10)
}

export function formatWeight (weight?: number):string {
    if (!weight) {
        return "--"
    }
    return (weight / 10).toString().replaceAll(".", ",") + " kg"
}

export function formatSize (height?: number):string {
    if (!height) {
        return "--"
    }
    return (height / 10).toString().replaceAll(".", ",") + " m"
}

export const  basePokemonStats = [
          {
            base_stat: 45,
            stat: {
              name: "hp",
            }
          },
          {
            "base_stat": 49,
            "stat": {
              "name": "attack",
            }
          },
    {
      "base_stat": 49,
      "stat": {
        "name": "defense",
      }
    },
    {
      "base_stat": 65,
      "stat": {
        "name": "special-attack",
      }
    },
    {
      "base_stat": 65,
      "stat": {
        "name": "special-defense",
      }
    },
    {
      "base_stat": 45,
      "stat": {
        "name": "speed",
      }
    }
  ]
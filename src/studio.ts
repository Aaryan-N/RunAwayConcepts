// Everything on the site that changes: links, games and socials.

// Add each new social here. It shows up in the contact section and the footer.
export const socials = [
  { label: 'Discord', href: 'https://discord.gg/2ydNd8qgEp' },
  { label: 'YouTube', href: 'https://www.youtube.com/@RunAwayConcepts' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@run_away_concepts' },
  { label: 'Instagram', href: 'https://www.instagram.com/runaway.concepts/' },
  { label: 'Roblox community', href: 'https://www.roblox.com/communities/1020614856/Run-Away-Concepts' },
]

export const fizzRunners = 'https://www.roblox.com/games/140555898846536'

// The split-flap board. Names fit 12 letters, statuses fit 5.
export const board = [
  { name: 'Fizz Runners', status: 'Alpha' },
  { name: 'Unannounced', status: 'Soon' },
]

export const image = (name: string) => `${import.meta.env.BASE_URL}img/${name}`

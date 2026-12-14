// Sorts the cowsay "cows" into three groups, shown in this order:
// classic cows, smaller other animals, then the big extended drawings

export interface ICowGroup {
  key: 'standard' | 'animals' | 'extended'
  label: string
  blurb: string
}

export const cowGroups: ICowGroup[] = [
  {
    key: 'standard',
    label: 'Standard cows',
    blurb: 'Classic cows, and a few friends drawn the same way.',
  },
  {
    key: 'animals',
    label: 'Other animals',
    blurb: 'Small and mid-sized critters: koalas, kitties, frogs and more.',
  },
  {
    key: 'extended',
    label: 'Extended cows',
    blurb: 'The big ones: dragons, turkeys, turtles and other large-format art.',
  },
]

// Drawn as a cow, or in the same classic cow shape
const standardCowNames = [
  'default',
  'cower',
  'flaming-sheep',
  'moofasa',
  'moose',
  'mutilated',
  'satanic',
  'sheep',
  'skeleton',
  'small',
  'supermilker',
  'vader',
  'www',
]

// Small and mid-sized drawings that aren't cow-shaped
const otherAnimalNames = [
  'bud-frogs',
  'bunny',
  'cheese',
  'chick',
  'chicken-and-egg',
  'elephant',
  'elephant-in-snake',
  'hellokitty',
  'kitty',
  'koala',
  'kosh',
  'luke-koala',
  'meow',
  'milk',
  'ren',
  'squirrel',
  'stimpy',
  'tux',
  'vader-koala',
]

const groupOf: Record<string, ICowGroup['key']> = {}
standardCowNames.forEach((c) => (groupOf[c] = 'standard'))
otherAnimalNames.forEach((c) => (groupOf[c] = 'animals'))

// Anything not listed (including cows added later) counts as extended
export function cowGroupKey(name: string): ICowGroup['key'] {
  return groupOf[name] || 'extended'
}

// "default" shows as "Cow", dashes become spaces: "bud-frogs" -> "Bud frogs"
export function cowLabel(name: string) {
  let label = name === 'default' ? 'cow' : name
  label = label.replace(/-/g, ' ')
  return label.length > 0 ? label[0].toUpperCase() + label.substring(1) : label
}

// Each group in display order, its cows A-Z ("Cow" always first)
export function groupCows(cowList: string[]) {
  const byLabel = (a: string, b: string) => {
    if (a === 'default') return -1
    if (b === 'default') return 1
    return cowLabel(a).localeCompare(cowLabel(b))
  }
  return cowGroups.map((group) => ({
    ...group,
    cows: cowList.filter((c) => cowGroupKey(c) === group.key).sort(byLabel),
  }))
}

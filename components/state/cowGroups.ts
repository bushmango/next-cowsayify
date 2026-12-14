// Sorts the cowsay "cows" into classic cow-shaped ones and everything else

// Drawn as a cow, or in the same classic cow shape
export const standardCowNames = [
  'default',
  'cower',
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

const standardSet = new Set(standardCowNames)

export const cowGroupLabels = {
  standard: 'Standard cows',
  extended: 'Extended cows',
}

export function isStandardCow(name: string) {
  return standardSet.has(name)
}

// "default" shows as "Cow", dashes become spaces: "bud-frogs" -> "Bud frogs"
export function cowLabel(name: string) {
  let label = name === 'default' ? 'cow' : name
  label = label.replace(/-/g, ' ')
  return label.length > 0 ? label[0].toUpperCase() + label.substring(1) : label
}

// Standard cows first ("Cow" leading), then the extended herd, each A-Z
export function groupCows(cowList: string[]) {
  const byLabel = (a: string, b: string) => {
    if (a === 'default') return -1
    if (b === 'default') return 1
    return cowLabel(a).localeCompare(cowLabel(b))
  }
  return {
    standard: cowList.filter((c) => isStandardCow(c)).sort(byLabel),
    extended: cowList.filter((c) => !isStandardCow(c)).sort(byLabel),
  }
}

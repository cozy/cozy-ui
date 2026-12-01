export const COLORS = [
  '#273891',
  '#7E57E3',
  '#9E83E8',
  '#91CEF6',
  '#2D83FF', // file-folder color, don't remove it
  '#006BD8',
  '#038199',
  '#51B588',
  '#457D6C',
  '#1EBBCC',
  '#E0465C',
  '#ED20A4',
  '#ED768D',
  '#B85B17',
  '#EDA91D',
  '#BA8144',
  '#ED916B',
  '#EDC661',
  '#131326',
  '#646580'
]

const CONTRAST_COLOR_NAMES = {
  '#7E57E3': 'purple',
  '#9E83E8': 'lavender',
  '#038199': 'teal',
  '#51B588': 'green',
  '#1EBBCC': 'turquoise',
  '#E0465C': 'red',
  '#ED20A4': 'magenta',
  '#ED768D': 'pink',
  '#EDA91D': 'amber',
  '#BA8144': 'tan',
  '#ED916B': 'salmon',
  '#EDC661': 'yellow'
}

export const COLOR_LIST_NAMES = Object.values(CONTRAST_COLOR_NAMES)

/**
 * Background of a ColorList colour in the high contrast theme, when it has
 * its own variant
 *
 * @param {object} theme - Material UI theme
 * @param {string} color - Hexadecimal colour, as `#RRGGBB`
 * @returns {string|null}
 */
export const getContrastColor = (theme, color) => {
  const name = CONTRAST_COLOR_NAMES[color.toUpperCase()]

  return theme.type === 'contrast' && name
    ? theme.palette.colorList[name]
    : null
}

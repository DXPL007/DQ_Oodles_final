import moment from 'moment'

export const generateQueryParams = (args: any) => {
  let str = ''
  let replace = ''
  for (const key in args) {
    if (typeof args[key] === 'object') {
      for (const key1 in args[key]) {
        str += `&filters[${key1}]=${args[key][key1]}`
        replace = str.slice(1)
      }
    } else {
      str += `&${key}=${args[key]}`
      replace = str.slice(1)
    }
  }
  return replace
}

export function getQueryParam(key: string): string | null {
  const search = window.location.search
  return new URLSearchParams(search).get(key)
}

export const dateFormat = (date: string) => {
  return moment(date).format('MMMM DD, yyyy')
}

// export function getAvatarName(fullName: string) {
//   return fullName
// ?.split(' ')
//     .map((word: string) => word[0].toUpperCase())
//     .join('')
// }
export function getAvatarName(fullName?: string): string {
  if (!fullName || typeof fullName !== 'string') return ''

  return fullName
    .trim()
    .split(/\s+/)
    .map((word) => (word && word[0] ? word[0].toUpperCase() : ''))
    .join('')
}

export const useRenderLogger = (name: string) => {
  // console.log(`[Render] ${name} rendered`) commented out to avoid cluttering console logs
}

export function generatePlaceholderLogo(options = {}) {
  const defaultParams = {
    text: 'Your Logo',
    height: 60,
    fontSize: 32,
    bgColor: 'transparent',
    textColor: 'white',
    fontStyle: 'minimalistic'
  }

  const params = { ...defaultParams, ...options }

  // Extract initials from words split by space, underscore, or dash
  const initials = params.text
    .split(/[\s_-]+/) // split on space, underscore, or dash
    .filter(word => word.length > 0)
    .map(word => word[0].toUpperCase())
    .join('')

  const averageCharWidth = params.fontSize * 0.6
  const buffer = 10
  const width = Math.ceil(initials.length * averageCharWidth + buffer)

  const fontFamilies: Record<string, string> = {
    minimalistic: 'Inter',
    elegant: 'Playfair Display',
    bold: 'Montserrat',
    luxury: 'Crimson Text',
    tech: 'JetBrains Mono',
    creative: 'Poppins',
    professional: 'Roboto',
    artistic: 'Dancing Script',
    editorial: 'Merriweather',
    display: 'Oswald',
    vintage: 'Abril Fatface',
    modern: 'Work Sans',
    casual: 'Nunito',
    corporate: 'Source Sans Pro',
    geometric: 'Raleway',
    handwritten: 'Kalam',
    condensed: 'Fjalla One',
    'serif-classic': 'Libre Baskerville',
    futuristic: 'Orbitron',
    playful: 'Quicksand'
  }

  const fontFamily = fontFamilies[params.fontStyle] || fontFamilies['minimalistic']

  return `https://placehold.co/${width}x${params.height}/${params.bgColor}/${params.textColor}?text=${encodeURIComponent(initials)}&fontsize=${params.fontSize}&font=${encodeURIComponent(fontFamily)}`
}


import { addCollection } from '@iconify/vue'
import { CLASSIC_ICON_MAP } from '@/icons/aero-classic.js'

export const VALID_ICON_PACKS = ['default', 'aero-glossy', 'oxygen', 'tango', 'silk']

export const ICON_PACK_OPTIONS = [
  {
    value: 'default',
    labelKey: 'iconPackDefault',
    tagKey: 'iconPackDefaultTag',
    prefix: null,
  },
  {
    value: 'aero-glossy',
    labelKey: 'iconPackAeroGlossy',
    tagKey: 'iconPackAeroGlossyTag',
    prefix: 'aero-classic',
  },
  {
    value: 'oxygen',
    labelKey: 'iconPackOxygen',
    tagKey: 'iconPackOxygenTag',
    prefix: 'pack-oxygen',
  },
  {
    value: 'tango',
    labelKey: 'iconPackTango',
    tagKey: 'iconPackTangoTag',
    prefix: 'pack-tango',
  },
  {
    value: 'silk',
    labelKey: 'iconPackSilk',
    tagKey: 'iconPackSilkTag',
    prefix: 'pack-silk',
  },
]

// Canonical icon keys derived from CLASSIC_ICON_MAP (e.g. 'hugeicons:mailbox-01' -> 'inbox')
export const ICON_KEY_MAP = Object.fromEntries(
  Object.entries(CLASSIC_ICON_MAP).map(([flatName, classicName]) => [
    flatName,
    classicName.replace(/^aero-classic:/, ''),
  ])
)

const ALL_KEYS = [...new Set(Object.values(ICON_KEY_MAP))]

function registerAssetPack(prefix, folder, ext) {
  const baseUrl = `${import.meta.env.BASE_URL}icon-packs/${folder}/`
  const icons = {}
  for (const key of ALL_KEYS) {
    icons[key] = {
      body: `<image href="${baseUrl}${key}.${ext}" width="24" height="24" preserveAspectRatio="xMidYMid meet"/>`,
    }
  }
  addCollection({
    prefix,
    width: 24,
    height: 24,
    icons,
  })
}

registerAssetPack('pack-oxygen', 'oxygen', 'png')
registerAssetPack('pack-tango', 'tango', 'svg')
registerAssetPack('pack-silk', 'silk', 'png')

export function normalizeIconPack(pack) {
  if (VALID_ICON_PACKS.includes(pack)) {
    return pack
  }
  return 'default'
}

export function resolveIconForPack(flatName, iconPack) {
  if (!iconPack || iconPack === 'default') {
    return flatName
  }
  const key = ICON_KEY_MAP[flatName]
  if (!key) {
    return flatName
  }
  if (iconPack === 'aero-glossy') {
    return `aero-classic:${key}`
  }
  if (iconPack === 'oxygen') {
    return `pack-oxygen:${key}`
  }
  if (iconPack === 'tango') {
    return `pack-tango:${key}`
  }
  if (iconPack === 'silk') {
    return `pack-silk:${key}`
  }
  return flatName
}

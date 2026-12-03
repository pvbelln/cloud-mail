import { useUiStore } from '@/store/ui.js'
import { resolveIconForPack } from '@/icons/icon-packs.js'

export function useThemeIcon() {
  const uiStore = useUiStore()

  return function resolveThemeIcon(iconName) {
    return resolveIconForPack(iconName, uiStore.iconPack)
  }
}

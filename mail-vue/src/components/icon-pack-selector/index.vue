<template>
  <div class="icon-pack-options" role="radiogroup" :aria-label="t('iconPack')">
    <label
      v-for="pack in ICON_PACK_OPTIONS"
      :key="pack.value"
      class="icon-pack-card"
      :class="{ 'is-selected': currentPack === pack.value }"
    >
      <span class="icon-pack-preview" aria-hidden="true">
        <Icon
          v-for="sample in sampleIcons"
          :key="sample"
          :icon="resolveIconForPack(sample, pack.value)"
          width="22"
          height="22"
        />
      </span>
      <span class="icon-pack-caption">
        <span class="icon-pack-meta">
          <span class="icon-pack-name">{{ t(pack.labelKey) }}</span>
          <span class="icon-pack-tag">{{ t(pack.tagKey) }}</span>
        </span>
        <input
          type="radio"
          :name="groupName"
          :value="pack.value"
          :checked="currentPack === pack.value"
          @change="changePack(pack.value)"
        >
      </span>
    </label>
  </div>
</template>

<script setup>
import { computed, useId } from 'vue'
import { Icon } from '@iconify/vue'
import { useI18n } from 'vue-i18n'
import { useUiStore } from '@/store/ui.js'
import { ICON_PACK_OPTIONS, normalizeIconPack, resolveIconForPack } from '@/icons/icon-packs.js'

const { t } = useI18n()
const uiStore = useUiStore()
const groupName = useId()

const sampleIcons = [
  'hugeicons:mailbox-01',
  'hugeicons:quill-write-01',
  'flat-color-icons:folder',
  'fluent:settings-48-regular',
]

const currentPack = computed(() => normalizeIconPack(uiStore.iconPack, uiStore.theme))

function changePack(nextPack) {
  const normalized = normalizeIconPack(nextPack, uiStore.theme)
  if (normalized === currentPack.value) return
  uiStore.setIconPack(normalized)
}
</script>

<style scoped lang="scss">
.icon-pack-options {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(168px, 180px));
  gap: 14px;
  width: 100%;
  max-width: 960px;

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.icon-pack-card {
  min-width: 0;
  padding: 10px;
  border: 1px solid var(--el-border-color);
  border-radius: 8px;
  background: var(--el-fill-color-blank);
  cursor: pointer;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:hover,
  &.is-selected {
    border-color: var(--el-color-primary);
  }

  &.is-selected {
    box-shadow: 0 0 0 1px var(--el-color-primary);
  }

  &:has(input:focus-visible) {
    outline: 2px solid var(--el-color-primary);
    outline-offset: 3px;
  }
}

.icon-pack-preview {
  display: flex;
  align-items: center;
  justify-content: space-around;
  gap: 6px;
  height: 54px;
  padding: 0 8px;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  background: var(--el-fill-color-lighter);
  color: var(--el-text-color-primary);
}

.icon-pack-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 8px;

  input {
    flex-shrink: 0;
    margin: 0;
    accent-color: var(--el-color-primary);
    cursor: pointer;
  }
}

.icon-pack-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.icon-pack-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.icon-pack-tag {
  font-size: 11px;
  color: var(--el-text-color-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>

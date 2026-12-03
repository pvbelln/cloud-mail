<template>
  <div class="theme-options" role="radiogroup" :aria-label="t('themeStyle')">
    <label
      v-for="option in themeOptions"
      :key="option.value"
      class="theme-card"
      :class="{ 'is-selected': currentTheme === option.value }"
    >
      <span
        class="theme-preview"
        :class="{
          'preview-dark': option.value === 'dark',
          'preview-aero': option.value === 'aero',
          'preview-liquid-glass': option.value === 'liquid-glass',
        }"
        aria-hidden="true"
      >
        <span class="preview-sidebar">
          <i/><i/><i/>
        </span>
        <span class="preview-main">
          <span v-if="option.value === 'aero' || option.value === 'liquid-glass'" class="preview-topbar"/>
          <i/><i/><i/>
        </span>
      </span>
      <span class="theme-caption">
        <span>{{ t(option.label) }}</span>
        <input
          type="radio"
          :name="groupName"
          :value="option.value"
          :checked="currentTheme === option.value"
          @change="changeTheme(option.value)"
        >
      </span>
    </label>
  </div>
</template>

<script setup>
import {computed, useId} from 'vue'
import {useI18n} from 'vue-i18n'
import {useUiStore} from '@/store/ui.js'
import {applyThemeToDocument, normalizeTheme} from '@/utils/theme.js'

const {t} = useI18n()
const uiStore = useUiStore()
const groupName = useId()
const themeOptions = [
  {label: 'lightTheme', value: 'light'},
  {label: 'darkTheme', value: 'dark'},
  {label: 'aeroTheme', value: 'aero'},
  {label: 'liquidGlassTheme', value: 'liquid-glass'},
]

const currentTheme = computed(() => normalizeTheme(uiStore.theme, uiStore.dark))

function changeTheme(nextTheme) {
  const normalized = normalizeTheme(nextTheme)
  if (normalized === currentTheme.value) return

  applyThemeToDocument(normalized)
  uiStore.setTheme(normalized)
}
</script>

<style scoped lang="scss">
.theme-options {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 180px));
  gap: 16px;
  width: 100%;
  max-width: 768px;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.theme-card {
  min-width: 0;
  padding: 8px;
  border: 1px solid var(--el-border-color);
  border-radius: 8px;
  cursor: pointer;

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

.theme-preview {
  position: relative;
  display: flex;
  aspect-ratio: 1.6;
  overflow: hidden;
  border: 1px solid #dfe1e5;
  border-radius: 4px;
  background: #ffffff;

  i {
    display: block;
    height: 6px;
    border-radius: 2px;
    background: #e2e4e8;
  }

  .preview-sidebar {
    display: grid;
    align-content: start;
    gap: 8px;
    width: 28%;
    padding: 12px 6px;
    background: #f0f1f3;

    i:first-child {
      background: #91caff;
    }
  }

  .preview-main {
    display: grid;
    flex: 1;
    align-content: start;
    gap: 12px;
    padding: 12px;

    i:first-child {
      width: 55%;
    }
  }

  &.preview-dark {
    background: #202124;
    border-color: #45474b;

    i {
      background: #505359;
    }

    .preview-sidebar {
      background: #303236;

      i:first-child {
        background: #409eff;
      }
    }
  }

  &.preview-aero {
    border-color: #6fb7e9;
    background:
      radial-gradient(circle at 88% 82%, rgba(86, 224, 178, 0.45), transparent 46%),
      linear-gradient(180deg, #dff3ff 0%, #f5fbff 48%, #e4f6ff 100%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);

    &::after {
      content: "";
      position: absolute;
      inset: 0 0 54% 0;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.48), rgba(255, 255, 255, 0.04));
      pointer-events: none;
    }

    i {
      height: 5px;
      border-radius: 999px;
      background: linear-gradient(180deg, #c6e6fb, #9fd2f5);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
    }

    .preview-sidebar {
      gap: 7px;
      padding: 10px 6px;
      background: linear-gradient(180deg, #c7e8ff 0%, #9ad2f8 55%, #84c7ef 100%);
      border-right: 1px solid #75b7e6;
      box-shadow: inset -1px 0 0 rgba(255, 255, 255, 0.65);

      i:first-child {
        height: 8px;
        background: linear-gradient(180deg, #6be37a 0%, #26b859 52%, #1ca34e 100%);
        border: 1px solid #188c43;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
      }

      i:nth-child(2) {
        background: linear-gradient(180deg, #ffffff 0%, #c6e8ff 100%);
        border: 1px solid #59a8e6;
      }
    }

    .preview-main {
      gap: 8px;
      padding: 0 8px 8px;

      .preview-topbar {
        display: block;
        height: 14px;
        margin: 0 -8px 2px;
        background: linear-gradient(180deg, #ffffff 0%, #d8efff 50%, #bddff8 52%, #d4eeff 100%);
        border-bottom: 1px solid #8ac0ea;
      }

      i:nth-of-type(1) {
        width: 62%;
        background: linear-gradient(180deg, #4cb4ff, #1b82d6);
      }
    }
  }

  &.preview-liquid-glass {
    border-color: rgba(255, 255, 255, 0.88);
    border-radius: 7px;
    background:
      radial-gradient(circle at 18% 18%, rgba(125, 185, 255, 0.52), transparent 52%),
      radial-gradient(circle at 86% 24%, rgba(202, 160, 255, 0.45), transparent 52%),
      radial-gradient(circle at 74% 88%, rgba(118, 229, 232, 0.44), transparent 52%),
      linear-gradient(135deg, #f3f7ff 0%, #faf5ff 52%, #eefcff 100%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 2px 8px rgba(15, 23, 42, 0.08);

    i {
      height: 5px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.85);
    }

    .preview-sidebar {
      gap: 6px;
      padding: 8px 6px;
      background: rgba(255, 255, 255, 0.46);
      border-right: 1px solid rgba(255, 255, 255, 0.75);

      i:first-child {
        height: 8px;
        background: linear-gradient(135deg, rgba(0, 122, 255, 0.85), rgba(88, 86, 214, 0.8));
        border-color: rgba(255, 255, 255, 0.55);
      }
    }

    .preview-main {
      gap: 7px;
      padding: 6px 8px 8px;

      .preview-topbar {
        display: block;
        height: 11px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.68);
        border: 1px solid rgba(255, 255, 255, 0.9);
      }

      i:nth-of-type(1) {
        width: 64%;
        background: rgba(0, 122, 255, 0.28);
      }
    }
  }
}

.theme-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 32px;
  padding-top: 4px;
  font-size: 14px;
  color: var(--el-text-color-primary);

  input {
    flex-shrink: 0;
    margin: 0;
    accent-color: var(--el-color-primary);
    cursor: pointer;
  }
}
</style>

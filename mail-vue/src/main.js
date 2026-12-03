import {createApp} from 'vue';
import App from './App.vue';
import router from './router';
import './style.css';
import './styles/theme-aero.scss';
import './styles/theme-liquid-glass.scss';
import '@/icons/aero-classic.js';
import '@/icons/icon-packs.js';
import { init } from '@/init/init.js';
import { createPinia } from 'pinia';
import piniaPersistedState from 'pinia-plugin-persistedstate';
import 'element-plus/theme-chalk/dark/css-vars.css';
import 'nprogress/nprogress.css';
import perm from "@/perm/perm.js";
import { useUiStore } from '@/store/ui.js';
import { applyThemeToDocument, normalizeTheme } from '@/utils/theme.js';
import { normalizeIconPack } from '@/icons/icon-packs.js';
const pinia = createPinia().use(piniaPersistedState)
import i18n from "@/i18n/index.js";
const app = createApp(App).use(pinia)
const uiStore = useUiStore(pinia)
const initialTheme = normalizeTheme(uiStore.theme, uiStore.dark)
const initialPack = normalizeIconPack(uiStore.iconPack, initialTheme)
uiStore.theme = initialTheme
uiStore.dark = initialTheme === 'dark'
uiStore.setIconPack(initialPack)
applyThemeToDocument(initialTheme)
await init()
app.use(router).use(i18n).directive('perm',perm)
app.config.devtools = true;

app.mount('#app');

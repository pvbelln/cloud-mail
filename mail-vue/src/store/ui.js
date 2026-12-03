import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', {
    state: () => ({
        asideShow: window.innerWidth > 1024,
        accountShow: false,
        backgroundLoading: true,
        changeNotice: 0,
        writerRef: null,
        changePreview: 0,
        previewData: {},
        key: 0,
        dark: false,
        theme: 'light',
        iconPack: 'default',
        asideCount: {
            email: 0,
            send: 0,
            sysEmail: 0
        }
    }),
    actions: {
        showNotice() {
            this.changeNotice ++
        },
        previewNotice(data) {
            this.previewData = data
            this.changePreview ++
        },
        setTheme(nextTheme) {
            this.theme = nextTheme
            this.dark = nextTheme === 'dark'
        },
        setIconPack(nextPack) {
            this.iconPack = nextPack
        }
    },
    persist: {
        pick: ['accountShow', 'dark', 'theme', 'iconPack'],
    },
})

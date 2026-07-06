import { defineStore } from 'pinia'
import type { Language } from '~/types'

export const useLangStore = defineStore('lang', () => {
  const lang = ref<Language>('ja')
  const isJa = computed(() => lang.value === 'ja')

  function setLang(l: Language) {
    lang.value = l
  }

  function t(ja: string, en: string) {
    return lang.value === 'ja' ? ja : en
  }

  return { lang, isJa, setLang, t }
})

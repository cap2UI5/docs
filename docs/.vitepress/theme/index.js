// https://vitepress.dev/guide/custom-theme
import {onContentUpdated} from 'vitepress'
import {examples} from './examples.js'
import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './style.css'

/** @type {import('vitepress').Theme} */
export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
    })
  },
  setup() {
    onContentUpdated(examples)
  }
}

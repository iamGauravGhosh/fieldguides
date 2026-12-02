import DefaultTheme from 'vitepress/theme'

/** Shared documentation shell; language-specific layouts/components stay in apps. */
export function createFieldguideTheme({ Layout = DefaultTheme.Layout, components = {} } = {}) {
  return {
    extends: DefaultTheme,
    Layout,
    enhanceApp({ app }) {
      for (const [name, component] of Object.entries(components)) app.component(name, component)
    }
  }
}

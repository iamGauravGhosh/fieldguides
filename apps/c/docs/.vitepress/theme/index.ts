import { createFieldguideTheme } from '@packages/theme'
import Layout from './Layout.vue'
import Home from './components/Home.vue'
import Explorer from './components/Explorer.vue'
import '@packages/theme/styles.css'

export default createFieldguideTheme({
  Layout,
  components: { FieldguideHome: Home, ReferenceExplorer: Explorer }
})

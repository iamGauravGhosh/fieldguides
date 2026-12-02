import { createFieldguideTheme } from '@packages/theme'
import Layout from './Layout.vue'
import Home from './Home.vue'
import Explorer from './Explorer.vue'
import '@packages/theme/styles.css'
import './cpp.css'
export default createFieldguideTheme({ Layout, components: { FieldguideHome: Home, ReferenceExplorer: Explorer } })

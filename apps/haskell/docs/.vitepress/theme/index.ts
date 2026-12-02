import { createFieldguideTheme } from '@packages/theme'
import Home from './components/Home.vue'
import Layout from './Layout.vue'
import Explorer from './components/Explorer.vue'
import '@packages/theme/styles.css'
import './haskell.css'

export default createFieldguideTheme({ Layout, components: { HaskellHome: Home, HaskellExplorer: Explorer } })

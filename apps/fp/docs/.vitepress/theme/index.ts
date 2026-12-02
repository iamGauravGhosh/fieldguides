import { createFieldguideTheme } from '@packages/theme'
import Home from './components/Home.vue'
import ExampleExplorer from './components/ExampleExplorer.vue'
import PipelineLab from './components/PipelineLab.vue'
import '@packages/theme/styles.css'
import './fp.css'

export default createFieldguideTheme({ components: { FunctionalHome: Home, ExampleExplorer, PipelineLab } })

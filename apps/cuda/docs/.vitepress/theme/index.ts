import { createFieldguideTheme } from '@packages/theme'
import Download from './components/Download.vue'
import Home from './components/Home.vue'
import Explorer from './components/Explorer.vue'
import LaunchLab from './components/LaunchLab.vue'
import '@packages/theme/styles.css'
import './cuda.css'

export default createFieldguideTheme({ components: { CudaDownload: Download, CudaHome: Home, CudaExplorer: Explorer, CudaLaunchLab: LaunchLab } })

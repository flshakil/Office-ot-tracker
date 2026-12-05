import { createRoot } from 'react-dom/client'
import './legacy/style.css'
import LegacyHost from './LegacyHost.jsx'

createRoot(document.getElementById('root')).render(<LegacyHost />)

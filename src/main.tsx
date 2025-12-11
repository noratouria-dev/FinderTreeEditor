import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider, CssBaseline } from '@mui/material';
import './index.css'
import App from './App.tsx'
import { customTheme } from '../src/utils/theme.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
     <ThemeProvider theme={customTheme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
)

import { createRoot } from 'react-dom/client'
import App from './App.tsx'
const styleGlobal = `
  *{
    box-sizing: border-box;
    margin:0;
    padding: 0; 
  }
`

createRoot(document.getElementById('root')!).render(
  <>
  <style>{styleGlobal}</style>
    <App />
  </>
)

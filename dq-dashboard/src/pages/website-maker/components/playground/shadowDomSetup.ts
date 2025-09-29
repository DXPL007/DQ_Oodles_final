import { createRoot, Root } from 'react-dom/client'

/**
 * Sets up the shadow DOM for the playground, injects base CSS, and creates a React root.
 * Returns the created React root or null if setup fails.
 */
export function createIsolatedPlayground(shadowHostRef: React.RefObject<HTMLDivElement | null>, setReactRoot: (root: Root) => void) {
  if (!shadowHostRef.current) return

  try {
    // Create shadow DOM if not exists
    if (!shadowHostRef.current.shadowRoot) {
      const shadowRoot = shadowHostRef.current.attachShadow({ mode: 'open' })
      // Add error boundary for shadow content
      shadowRoot.addEventListener('error', (e) => {
        console.error('Shadow DOM Error:', e)
      })
    }

    const shadowRoot = shadowHostRef.current.shadowRoot
    if (!shadowRoot) throw new Error('Shadow root not found')
    shadowRoot.innerHTML = `
      <style>
        :host {
          all: initial;
          display: block;
          width: 100%;
          height: 100%;
          font-family: system-ui, -apple-system, sans-serif;
          contain: layout style paint;
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        .playground-container {
          width: 100%; height: auto; background: #fff; position: relative; overflow: auto;
        }
        /* Hide scrollbars for all browsers */
        .playground-container::-webkit-scrollbar { display: none; }
        .playground-container { -ms-overflow-style: none; scrollbar-width: none; }
        @media (max-width: 768px) { .playground-container { overflow: auto; } }
        .playground-container:focus { outline: 2px solid #007acc; outline-offset: 2px; }
        @media (prefers-color-scheme: dark) {
          .playground-container { background: #ffffff; color: #000; }
        }
        [data-editable='true'][style*='font-weight: bold'] { font-weight: bold !important; }
        [data-editable='true'][style*='font-style: italic'] { font-style: italic !important; }
        [data-editable='true'][style*='text-decoration: underline'] { text-decoration: underline !important; }
        [data-editable='true'][style*='text-align: left'] { text-align: left !important; }
        [data-editable='true'][style*='text-align: center'] { text-align: center !important; }
        [data-editable='true'][style*='text-align: right'] { text-align: right !important; }
      </style>
      <div class="playground-container" id="component-container"></div>
    `
    const componentContainer = shadowRoot.getElementById('component-container')
    if (componentContainer) {
      const root = createRoot(componentContainer)
      setReactRoot(root)
      console.log('🛡️ Isolated playground with React root created successfully')
      return root
    }
  } catch (error) {
    console.error('Failed to create isolated playground:', error)
    if (shadowHostRef.current) {
      shadowHostRef.current.innerHTML = `<div class="fallback-playground"><!-- Fallback content --></div>`
    }
  }
  return null
}

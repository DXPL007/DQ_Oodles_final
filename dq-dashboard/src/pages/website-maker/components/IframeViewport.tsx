import React, { useEffect, useRef, useState } from 'react'
import ReactDOM from 'react-dom'

interface IframeViewportProps {
  widthPx: number
  children: React.ReactNode
}

const IframeViewport: React.FC<IframeViewportProps> = ({ widthPx, children }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [mountNode, setMountNode] = useState<HTMLElement | null>(null)

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    const onLoad = () => {
      const doc = iframe.contentDocument
      if (!doc) return
      
      // Get current font from main document to load into iframe
      const currentFontLink = document.head.querySelector('link[id*="font-"]') as HTMLLinkElement;
      const fontLinkHtml = currentFontLink ? `<link rel="stylesheet" href="${currentFontLink.href}" />` : '';
      
      // Reset defaults to minimize inherited browser styles and hide scrollbars
      doc.open()
      doc.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8"/>
          <meta name="viewport" content="width=device-width, initial-scale=1"/>
          ${fontLinkHtml}
          <style>
            html, body {
              overflow: auto;
              margin: 0;
              padding: 0;
              background: transparent;
            }
            html::-webkit-scrollbar, body::-webkit-scrollbar {
              display: none;
            }
            html, body {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
            
            /* Ensure fonts are properly loaded */
            * {
              font-family: inherit;
            }
          </style>
        </head>
        <body></body>
        </html>
      `)
      doc.close()
      setMountNode(doc.body)
    }

    if (iframe.contentDocument?.readyState === 'complete') {
      onLoad()
    } else {
      iframe.addEventListener('load', onLoad)
      return () => iframe.removeEventListener('load', onLoad)
    }
  }, [widthPx])

  return (
    <iframe
      ref={iframeRef}
      style={{ 
        width: `${widthPx}px`, 
        height: '100%', 
        border: '0', 
        background: 'transparent',
        overflow: 'hidden'
      }}
      sandbox="allow-same-origin allow-scripts allow-forms allow-pointer-lock allow-popups allow-modals"
    >
      {mountNode && ReactDOM.createPortal(children, mountNode)}
    </iframe>
  )
}

export default IframeViewport 
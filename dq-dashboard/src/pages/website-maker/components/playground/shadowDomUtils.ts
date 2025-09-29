// Utility functions for Shadow DOM operations in Playground
import { injectAnalytics } from './analyticsInjection';
import type { ProjectSettings } from '@/components/modal/site-settings';

export function injectStyles(shadowRoot: ShadowRoot | null, styles: string) {
  if (!shadowRoot) return
  const styleElement = document.createElement('style')
  styleElement.textContent = styles
  shadowRoot.appendChild(styleElement)
}

export function loadExternalStyles(shadowRoot: ShadowRoot | null, href: string) {
  if (!shadowRoot) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = href
  link.onload = () => console.log('External CSS loaded:', href)
  link.onerror = () => console.error('Failed to load CSS:', href)
  shadowRoot.appendChild(link)
}

export function loadFontAwesome(shadowRoot: ShadowRoot | null, version: string = '6.4.0') {
  if (!shadowRoot) return
  
  // Check if Font Awesome is already loaded in this shadow root
  const existingFontAwesome = shadowRoot.querySelector('link[href*="font-awesome"]')
  if (existingFontAwesome) {
    console.log('Font Awesome already loaded in shadow DOM')
    return
  }
  
  // Try to copy Font Awesome from main document first
  const mainDocFontAwesome = document.querySelector('link[href*="font-awesome"]')
  if (mainDocFontAwesome) {
    const clonedLink = mainDocFontAwesome.cloneNode(true) as HTMLLinkElement
    shadowRoot.appendChild(clonedLink)
    console.log('Font Awesome copied from main document to shadow DOM')
  } else {
    // Fallback to loading from CDN
    const fontAwesomeUrl = `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/${version}/css/all.min.css`
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = fontAwesomeUrl
    link.crossOrigin = 'anonymous'
    link.referrerPolicy = 'no-referrer'
    shadowRoot.appendChild(link)
    console.log('Font Awesome loaded from CDN to shadow DOM')
  }
  
  // Add Font Awesome fix CSS regardless of source
  const fontAwesomeFixCSS = `
    .fas, .far, .fab, .fa, i[class*="fa-"] {
      font-family: "Font Awesome 6 Free", "Font Awesome 6 Pro", "Font Awesome 6 Brands" !important;
      font-weight: 900 !important;
      font-style: normal !important;
      font-variant: normal !important;
      text-rendering: auto !important;
      line-height: 1 !important;
      -webkit-font-smoothing: antialiased !important;
      -moz-osx-font-smoothing: grayscale !important;
      display: inline-block !important;
      width: auto !important;
      height: auto !important;
    }
    .far {
      font-weight: 400 !important;
    }
    .fab {
      font-weight: 400 !important;
      font-family: "Font Awesome 6 Brands" !important;
    }
  `
  const styleElement = document.createElement('style')
  styleElement.id = 'fontawesome-fix'
  styleElement.textContent = fontAwesomeFixCSS
  shadowRoot.appendChild(styleElement)
}

export function injectProjectAnalytics(shadowRoot: ShadowRoot | null, projectSettings: ProjectSettings | null) {
  if (!shadowRoot || !projectSettings) return
  
  try {
    injectAnalytics(shadowRoot, projectSettings)
  } catch (error) {
    console.error('Failed to inject analytics:', error)
  }
}
/**
 * Action Handler Utility
 * Handles different types of element actions like scroll, navigation, etc.
 */

export interface ElementAction {
  type: 'scroll_to_component' | 'navigate_to_page' | 'open_url' | 'custom'
  name: string // User-defined name for the action
  target: string // component name, page path, or URL
  pageId?: string // for cross-page navigation
  options?: {
    smooth?: boolean
    offset?: number
    newTab?: boolean
  }
}

/**
 * Execute an element action
 */
export function executeAction(action: ElementAction, shadowRoot?: ShadowRoot, dispatch?: any) {
  console.log('Executing action:', action)
  
  switch (action.type) {
    case 'scroll_to_component':
      scrollToComponent(action.target, action.options, shadowRoot)
      break
    case 'navigate_to_page':
      navigateToPage(action.target, action.pageId, dispatch)
      break
    case 'open_url':
      openUrl(action.target, action.options?.newTab)
      break
    case 'custom':
      executeCustomAction(action.name, action.target)
      break
    default:
      console.warn('Unknown action type:', action.type)
  }
}

/**
 * Scroll to a component on the same page
 */
function scrollToComponent(componentName: string, options?: { smooth?: boolean; offset?: number }, shadowRoot?: ShadowRoot) {
  console.log('DEBUG: Looking for component:', componentName)
  console.log('DEBUG: Shadow root available:', !!shadowRoot)
  
  // Try multiple ways to find the target element
  let targetElement = null
  
  if (shadowRoot) {
    // Method 1: Look in shadow DOM
    targetElement = shadowRoot.querySelector(`[data-component-name="${componentName}"]`)
    console.log('DEBUG: Shadow DOM search result:', !!targetElement)
  }
  
  if (!targetElement) {
    // Method 2: Look in regular DOM
    targetElement = document.querySelector(`[data-component-name="${componentName}"]`)
    console.log('DEBUG: Regular DOM search result:', !!targetElement)
  }
  
  if (!targetElement) {
    // Method 3: Look by class name patterns
    const classPatterns = [
      `[class*="${componentName.toLowerCase()}"]`,
      `[class*="${componentName}"]`,
      `.${componentName.toLowerCase()}`,
      `#${componentName.toLowerCase()}`
    ]
    
    for (const pattern of classPatterns) {
      targetElement = shadowRoot?.querySelector(pattern) || document.querySelector(pattern)
      if (targetElement) {
        console.log('DEBUG: Found by class pattern:', pattern)
        break
      }
    }
  }
  
  if (!targetElement) {
    // Method 4: Look for elements with specific data attributes
    const dataAttributes = [
      `[data-element-type*="${componentName}"]`,
      `[data-component="${componentName}"]`,
      `[data-section="${componentName}"]`
    ]
    
    for (const attr of dataAttributes) {
      targetElement = shadowRoot?.querySelector(attr) || document.querySelector(attr)
      if (targetElement) {
        console.log('DEBUG: Found by data attribute:', attr)
        break
      }
    }
  }
  
  if (targetElement) {
    console.log('DEBUG: Target element found, scrolling...')
    
    const offset = options?.offset || 0
    const smooth = options?.smooth !== false
    
    targetElement.scrollIntoView({
      behavior: smooth ? 'smooth' : 'auto',
      block: 'start',
      inline: 'nearest'
    })
    
    // Apply offset after scrolling
    if (offset !== 0) {
      setTimeout(() => {
        window.scrollBy(0, offset)
      }, smooth ? 300 : 0)
    }
    
    console.log('DEBUG: Scroll completed')
  } else {
    console.warn('DEBUG: Target component not found:', componentName)
    
    // Debug: List available components
    const allElements = shadowRoot ? 
      Array.from(shadowRoot.querySelectorAll('[data-component-name]')) :
      Array.from(document.querySelectorAll('[data-component-name]'))
    
    const componentNames = allElements.map(el => el.getAttribute('data-component-name')).filter(Boolean)
    console.log('DEBUG: Available components:', componentNames)
  }
}

/**
 * Navigate to another page
 */
function navigateToPage(pageTarget: string, pageId?: string, dispatch?: any) {
  console.log(`Navigate to page: ${pageTarget} (ID: ${pageId})`)
  
  // Check if we're in the builder environment
  const isInBuilder = window.location.pathname.includes('/website-maker')
  
  if (isInBuilder) {
    // In builder mode: switch to the target page within the builder
    console.log('DEBUG: In builder mode, switching page...')
    
    // Get the current builder state to find the page
    const builderState = (window as any).__BUILDER_STATE__
    if (builderState && builderState.pages) {
      let targetPageIndex = -1
      
      // PRIORITY 1: Try to find by pageId first (most reliable for newly created pages)
      if (pageId) {
        targetPageIndex = builderState.pages.findIndex((page: any) => page.id === pageId)
        console.log('DEBUG: Found page by pageId:', targetPageIndex, 'for pageId:', pageId)
      }
      
      // PRIORITY 2: If not found by pageId, try by page name/slug
      if (targetPageIndex === -1 && pageTarget && isNaN(Number(pageTarget))) {
        targetPageIndex = builderState.pages.findIndex((page: any) => 
          page.name?.toLowerCase() === pageTarget.toLowerCase() ||
          page.slug === pageTarget
        )
        console.log('DEBUG: Found page by name/slug:', targetPageIndex, 'for target:', pageTarget)
      }
      
      // PRIORITY 3: Finally try by numeric index (least reliable due to page reordering)
      if (targetPageIndex === -1 && !isNaN(Number(pageTarget))) {
        const indexTarget = parseInt(pageTarget)
        if (indexTarget >= 0 && indexTarget < builderState.pages.length) {
          targetPageIndex = indexTarget
          console.log('DEBUG: Using page index:', targetPageIndex)
        }
      }
      
      if (targetPageIndex >= 0 && targetPageIndex < builderState.pages.length) {
        console.log('DEBUG: Found target page at index:', targetPageIndex)
        
        // Use the passed dispatch function or fallback to global
        const dispatchFn = dispatch || (window as any).__REDUX_DISPATCH__
        if (dispatchFn) {
          dispatchFn({ type: 'builder/setCurrentPage', payload: targetPageIndex })
          console.log(`Switched to page index: ${targetPageIndex}`)
          
          // Also update the URL to match the selected page
          const targetPage = builderState.pages[targetPageIndex]
          if (targetPage) {
            const pageSlug = targetPage.slug || targetPage.name?.toLowerCase().replace(/\s+/g, '-') || `page-${targetPageIndex}`
            const newUrl = `${window.location.pathname}#${pageSlug}`
            window.history.pushState({}, '', newUrl)
            console.log('Updated URL to:', newUrl)
          }
        } else {
          console.warn('Redux dispatch not available for page navigation')
        }
      } else {
        console.warn(`Page not found: ${pageTarget} (ID: ${pageId})`)
        console.log('Available pages:', builderState.pages.map((p: any, i: number) => ({ 
          index: i, 
          id: p.id, 
          name: p.name, 
          slug: p.slug 
        })))
      }
    } else {
      console.warn('Builder state not available for page navigation')
    }
  } else {
    // In live mode: use browser navigation
    console.log('DEBUG: In live mode, using browser navigation...')
    
    // Check if it's a relative path or absolute URL
    if (pageTarget.startsWith('http')) {
      // External URL
      window.location.href = pageTarget
    } else {
      // Internal path - use history API or simple navigation
      if (window.history && window.history.pushState) {
        window.history.pushState({}, '', pageTarget)
        // Trigger a popstate event to update the app
        window.dispatchEvent(new PopStateEvent('popstate'))
      } else {
        // Fallback to direct navigation
        window.location.pathname = pageTarget
      }
    }
  }
}

/**
 * Open external URL
 */
function openUrl(url: string, newTab: boolean = true) {
  if (newTab) {
    window.open(url, '_blank', 'noopener,noreferrer')
  } else {
    window.location.href = url
  }
}

/**
 * Execute custom action
 */
function executeCustomAction(name: string, target: string) {
  console.log(`Executing custom action: ${name} -> ${target}`)
  // Custom actions can be implemented here
  // For now, just log the action
}

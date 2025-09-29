import React, { useRef, useEffect, useCallback, useState, useMemo, Suspense, Fragment } from 'react'
import EditElementModal from './EditElementModal'
import InlineEditToolbar from './InlineEditToolbar'
import { IconPicker } from '@/components/modal'
import { Root } from 'react-dom/client'
import { useGetProjectWithPagesQuery } from '@/redux/api/builder.api.slice'
import {
  setProject,
  setPages,
  updateSharedComponent,
  setCurrentPage,
  setLoading,
  setError,
  setCurrentElement,
  setIconPicker,
  setEditModalOpen
} from '@/redux/slices/builder.slice'
import { useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { setSelectedPaletteIndex } from '@/redux/slices/builder.slice'
import { createIsolatedPlayground } from './playground/shadowDomSetup'
import { loadExternalStyles, loadFontAwesome, injectProjectAnalytics } from './playground/shadowDomUtils'
import { setupEditableElementEventDelegation } from './playground/eventHandlers'
import { COLOR_PALETTES, getDefaultPaletteIndex } from '../constants/colorPalettes'
import { populateNavigationActions } from "@/utils/navigationActionPopulator"

// Helper function to set value by path
function setValueByPath(obj: any, path: string, value: any) {
  const keys = path.replace(/\[(\w+)\]/g, '.$1').split('.')
  let o = obj
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i]
    const nextKey = keys[i + 1]
    const nextIsArrayIndex = !isNaN(Number(nextKey))
    const isArrayIndex = !isNaN(Number(key))
    
    if (isArrayIndex) {
      if (!Array.isArray(o)) {
        console.warn(`Expected array at path but found:`, typeof o, o)
        return
      }
      const index = Number(key)
      while (o.length <= index) {
        o.push({})
      }
      if (!o[index] || typeof o[index] !== 'object') {
        o[index] = nextIsArrayIndex ? [] : {}
      }
      o = o[index]
    } else {
      if (!o[key] || typeof o[key] !== 'object') {
        o[key] = nextIsArrayIndex ? [] : {}
      }
      o = o[key]
    }
  }
  if (o && typeof o === 'object') {
    o[keys[keys.length - 1]] = value
  }
}

interface DynamicComponentLoaderProps {
  url: string
  props: any
  onError: (error: any, url: string) => void
  onSuccess: (url: string) => void
}

// DynamicComponentLoader for Shadow DOM
const DynamicComponentLoader = ({
  url,
  props = {},
  onError,
  onSuccess
}: DynamicComponentLoaderProps) => {
  const DynamicComponent = useMemo(() => {
    if (!url || !url.trim()) return null

    return React.lazy(() => {
      return import(/* @vite-ignore */ url)
        .then((module) => {
          // Add a delay to see the skeleton loader (remove this in production)
          return new Promise<typeof module>(resolve => {
            setTimeout(() => {
              onSuccess?.(url)
              console.log(`✅ Component loaded: ${url}`)
              resolve(module)
            }, 3000) // 3 second delay to see skeleton
          })
        })
        .catch((error) => {
          onError?.(error, url)
          console.error('❌ Error loading component:', error)
          throw error
        })
    })
  }, [url])

  if (!DynamicComponent) {
    return (
      <div
        style={{
          color: '#dc2626',
          background: '#fef2f2',
          padding: '1rem',
          borderRadius: '0.5rem',
          border: '1px solid #fecaca',
          margin: '1rem'
        }}
      >
        No URL provided
      </div>
    )
  }

  return (
    <Suspense
      fallback={
        <div
          style={{
            background: '#f8fafc',
            padding: '1rem',
            borderRadius: '0.5rem',
            margin: '0.5rem 0',
            border: 'none',
            outline: 'none',
            boxShadow: 'none'
          }}
        >
          {/* Skeleton Loader */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {/* Header skeleton */}
            <div style={{
              height: '2rem',
              background: 'linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite',
              borderRadius: '0.25rem',
              border: 'none',
              outline: 'none'
            }} />
            {/* Content skeleton lines */}
            <div style={{
              height: '1rem',
              background: 'linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite',
              borderRadius: '0.25rem',
              width: '80%',
              border: 'none',
              outline: 'none'
            }} />
            <div style={{
              height: '1rem',
              background: 'linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite',
              borderRadius: '0.25rem',
              width: '60%',
              border: 'none',
              outline: 'none'
            }} />
            {/* Button skeleton */}
            <div style={{
              height: '2.5rem',
              background: 'linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite',
              borderRadius: '0.5rem',
              width: '8rem',
              marginTop: '0.5rem',
              border: 'none',
              outline: 'none'
            }} />
          </div>
          <style>{`
            @keyframes shimmer {
              0% { background-position: -200% 0; }
              100% { background-position: 200% 0; }
            }
          `}</style>
        </div>
      }
    >
      <DynamicComponent {...props} />
    </Suspense>
  )
}

export const Playground = () => {
  const dispatch = useAppDispatch()
  const { id: projectId } = useParams()
  const { data: result, isLoading, error } = useGetProjectWithPagesQuery(projectId ?? '')

  // State for dynamic components
  // const [componentUrl, setComponentUrl] = useState('')
  // const [componentProps, setComponentProps] = useState({})
  const [reactRoot, setReactRoot] = useState<Root | null>(null)

  const { currentPage, pages, project, currentTextPath, currentStylePath, currentComponent, currentComponentLevel, iconPicker, editModalOpen, elementClickTimestamp, editMode } = useAppSelector((state) => state.builder)
  const [modalOpen, setModalOpen] = useState(false)
  const [inlineToolbarVisible, setInlineToolbarVisible] = useState(false)
  const [toolbarPosition, setToolbarPosition] = useState({ x: 0, y: 0 })
  const [toolbarElementData, setToolbarElementData] = useState({
    componentIndex: null as number | null,
    textPath: null as string | null,
    stylePath: null as string | null,
    elementRect: undefined as DOMRect | undefined,
    hasButtonAction: false
  })
  
  // Show inline toolbar when an editable element is clicked (text or style path set)
  useEffect(() => {
    if (!editMode) {
      setInlineToolbarVisible(false)
      setModalOpen(false)
      dispatch(setEditModalOpen(false))
      return
    }
    console.log('useEffect triggered:', { currentComponent, currentTextPath, currentStylePath, currentComponentLevel, elementClickTimestamp })
    // Only show inline toolbar for text/style editing, not for component-level editing
    if (typeof currentComponent === 'number' && (currentTextPath || currentStylePath) && !currentComponentLevel) {
      console.log('Opening inline toolbar for element:', currentComponent, currentTextPath, 'timestamp:', elementClickTimestamp)
      
      // Find the clicked element in shadow DOM to get its position
      const shadowRoot = shadowHostRef.current?.shadowRoot
      if (shadowRoot) {
        // Find the element that was clicked - search for the element that contains the text path in data-element-type
        let editableElement: HTMLElement | null = null
        const componentElement = shadowRoot.querySelector(`[data-component-index="${currentComponent}"]`)
        if (componentElement) {
          // Find all elements with data-element-type within this component
          const elementsWithType = componentElement.querySelectorAll('[data-element-type]')
          for (const element of elementsWithType) {
            const elementType = element.getAttribute('data-element-type')
            if (elementType && currentTextPath && elementType.includes(currentTextPath)) {
              editableElement = element as HTMLElement
              break
            }
          }
        }
        if (editableElement) {
          const rect = editableElement.getBoundingClientRect()
          const shadowHostRect = shadowHostRef.current?.getBoundingClientRect()
          
          // Check if this element is inside a dropdown (navbar or other)
          const dropdownParent = editableElement.closest('.navbar-dropdown')
          const anyDropdownParent = editableElement.closest('[class*="dropdown"]')
          const isInDropdown = !!(dropdownParent || anyDropdownParent)
          
          // Get all parent elements to debug the hierarchy
          const parentElements = []
          let parent = editableElement.parentElement
          while (parent && parentElements.length < 10) {
            parentElements.push({
              tagName: parent.tagName,
              className: parent.className,
              id: parent.id
            })
            parent = parent.parentElement
          }
          
          console.log('TOOLBAR POSITION DEBUG:', {
            element: editableElement.tagName,
            className: editableElement.className,
            id: editableElement.id,
            isInDropdown,
            dropdownParent: !!dropdownParent,
            anyDropdownParent: !!anyDropdownParent,
            parentElements,
            rect: {
              left: rect.left,
              top: rect.top,
              width: rect.width,
              height: rect.height
            },
            viewport: {
              scrollX: window.scrollX,
              scrollY: window.scrollY
            },
            shadowHostRect: shadowHostRect ? {
              left: shadowHostRect.left,
              top: shadowHostRect.top,
              width: shadowHostRect.width,
              height: shadowHostRect.height
            } : null
          })
          
          // Calculate position relative to viewport
          let x = rect.left + rect.width / 2 - 200 // Center toolbar horizontally (adjusted for wider toolbar)
          let y = rect.top - 2 // Position above element with almost no spacing
          
          // For dropdown items, adjust positioning to account for their absolute positioning
          if (isInDropdown) {
            console.log('TOOLBAR POSITION: Adjusting for dropdown item')
            console.log('TOOLBAR POSITION: Original position:', { x, y })
            console.log('TOOLBAR POSITION: Element rect details:', rect)
            
            // Check if the dropdown is hidden (zero dimensions)
            const dropdownContainer = editableElement.closest('.navbar-dropdown')
            if (dropdownContainer) {
              const dropdownRect = dropdownContainer.getBoundingClientRect()
              console.log('TOOLBAR POSITION: Dropdown container rect:', dropdownRect)
              
              // If dropdown has zero dimensions, it's hidden - use a different approach
              if (dropdownRect.width === 0 || dropdownRect.height === 0) {
                console.log('TOOLBAR POSITION: Dropdown is hidden, using "More" button position')
                
                // Find the "More" button that toggles this dropdown
                const moreButton = dropdownContainer.previousElementSibling
                if (moreButton) {
                  const moreButtonRect = moreButton.getBoundingClientRect()
                  console.log('TOOLBAR POSITION: More button rect:', moreButtonRect)
                  
                  // Position toolbar relative to the "More" button
                  x = moreButtonRect.left + moreButtonRect.width / 2 - 200
                  y = moreButtonRect.top - 50
                  
                  console.log('TOOLBAR POSITION: Positioned relative to More button:', { x, y })
                } else {
                  // Ultimate fallback - use navbar position
                  const navbar = editableElement.closest('[data-component="Navbar"]')
                  if (navbar) {
                    const navbarRect = navbar.getBoundingClientRect()
                    x = navbarRect.right - 400 // Position at right side of navbar
                    y = navbarRect.bottom + 10 // Below navbar
                    console.log('TOOLBAR POSITION: Positioned relative to navbar:', { x, y })
                  } else {
                    x = window.innerWidth - 410 // Right side of screen
                    y = 60 // Below typical navbar height
                    console.log('TOOLBAR POSITION: Using screen position fallback:', { x, y })
                  }
                }
              } else {
                // Dropdown is visible, use its position
                x = dropdownRect.left + dropdownRect.width / 2 - 200
                y = dropdownRect.top - 50
                console.log('TOOLBAR POSITION: Positioned relative to visible dropdown:', { x, y })
              }
            } else {
              // No dropdown container found, use safe fallback
              x = Math.max(rect.left + rect.width / 2 - 200, 10)
              y = Math.max(rect.top - 45, 10)
              console.log('TOOLBAR POSITION: No dropdown container, using fallback:', { x, y })
            }
            
            // Ensure toolbar doesn't go off-screen
            const toolbarWidth = 400
            if (x < 10) {
              x = 10
              console.log('TOOLBAR POSITION: Adjusted for left edge:', x)
            } else if (x + toolbarWidth > window.innerWidth) {
              x = window.innerWidth - toolbarWidth - 10
              console.log('TOOLBAR POSITION: Adjusted for right edge:', x)
            }
            
            // Ensure toolbar has reasonable Y position
            if (y < 10) {
              y = 70 // Safe position below navbar
              console.log('TOOLBAR POSITION: Adjusted Y to safe position:', y)
            }
            
            console.log('TOOLBAR POSITION: Final position:', { x, y })
          } else {
            console.log('TOOLBAR POSITION: Regular positioning for non-dropdown item')
          }
          
          // Enable in-place editing for text elements
          if (currentTextPath && editMode) {
            editableElement.contentEditable = 'true'
            editableElement.style.outline = '#3B82F6 solid 2px'
            editableElement.style.outlineOffset = '2px'
            
            // Focus the element for immediate editing with cursor positioning
            setTimeout(() => {
              editableElement?.focus()
              
              // Set cursor position at the end of the text
              if (editableElement && window.getSelection) {
                const selection = window.getSelection()
                
                try {
                  const range = document.createRange()
                  range.selectNodeContents(editableElement)
                  range.collapse(false) // false = collapse to end
                  
                  selection.removeAllRanges()
                  selection.addRange(range)
                } catch (error) {
                  console.warn('Could not position cursor at end:', error)
                }
              }
            }, 100)
            
            // Store original text for comparison
            const originalText = editableElement.textContent || ''
            let isEditing = false
            
            // Handle text changes without immediate Redux updates
            const handleTextChange = () => {
              isEditing = true
            }
            
            // Add event listeners for text changes
            editableElement.addEventListener('input', handleTextChange)
            // Save changes only when editing is complete
            const saveChanges = () => {
              const finalText = editableElement?.textContent || ''
              console.log(`PLAYGROUND: saveChanges called - originalText: "${originalText}", finalText: "${finalText}"`)
              if (finalText !== originalText && currentTextPath && pages && currentPage !== null) {
                const component = pages[currentPage].components[currentComponent]
                const componentName = component.component?.name
                
                // Check if this is a shared component (navbar or footer)
                const isSharedComponent = componentName === 'Navbar' || componentName === 'navbar_section' || 
                                        componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section'
                
                if (isSharedComponent) {
                  console.log(`PLAYGROUND: Updating shared component ${componentName} (ID: ${component.component_id})`)
                  console.log(`PLAYGROUND: Current text path: ${currentTextPath}`)
                  console.log(`PLAYGROUND: Final text: ${finalText}`)
                  console.log(`PLAYGROUND: Original component data:`, component.data)
                  
                  // Create updated data for shared component
                  const updatedData = JSON.parse(JSON.stringify(component.data))
                  
                  // Special handling for navItems and footer quickLinks to preserve action data
                  if (currentTextPath.includes('navItems[') && currentTextPath.includes('].value')) {
                    console.log(`PLAYGROUND: Detected navItem text edit - preserving action data`)
                    // Extract the navItem index from path like "navItems[0].value"
                    const navItemMatch = currentTextPath.match(/navItems\[(\d+)\]\.value/)
                    if (navItemMatch) {
                      const navItemIndex = parseInt(navItemMatch[1])
                      console.log(`PLAYGROUND: NavItem index: ${navItemIndex}`)
                      
                      if (updatedData.navItems && updatedData.navItems[navItemIndex]) {
                        // Log the original navItem before update
                        console.log(`PLAYGROUND: Original navItem[${navItemIndex}]:`, updatedData.navItems[navItemIndex])
                        
                        // Preserve the entire navItem object, only update the value
                        const existingNavItem = updatedData.navItems[navItemIndex]
                        updatedData.navItems[navItemIndex] = {
                          ...existingNavItem,  // Preserve action, href, style, etc.
                          value: finalText     // Only update the text value
                        }
                        console.log(`PLAYGROUND: Updated navItem[${navItemIndex}]:`, updatedData.navItems[navItemIndex])
                        console.log(`PLAYGROUND: Action preserved:`, updatedData.navItems[navItemIndex].action ? 'YES' : 'NO')
                      } else {
                        console.error(`PLAYGROUND: NavItem[${navItemIndex}] not found in updatedData.navItems`)
                      }
                    } else {
                      console.error(`PLAYGROUND: Could not extract navItem index from path: ${currentTextPath}`)
                    }
                  } else if (currentTextPath.includes('quickLinks[') && currentTextPath.includes('].value')) {
                    console.log(`PLAYGROUND: Detected footer quickLink text edit - preserving action data`)
                    // Extract the quickLink index from path like "quickLinks[0].value"
                    const quickLinkMatch = currentTextPath.match(/quickLinks\[(\d+)\]\.value/)
                    if (quickLinkMatch) {
                      const quickLinkIndex = parseInt(quickLinkMatch[1])
                      console.log(`PLAYGROUND: QuickLink index: ${quickLinkIndex}`)
                      
                      if (updatedData.quickLinks && updatedData.quickLinks[quickLinkIndex]) {
                        // Log the original quickLink before update
                        console.log(`PLAYGROUND: Original quickLink[${quickLinkIndex}]:`, updatedData.quickLinks[quickLinkIndex])
                        
                        // Preserve the entire quickLink object, only update the value
                        const existingQuickLink = updatedData.quickLinks[quickLinkIndex]
                        updatedData.quickLinks[quickLinkIndex] = {
                          ...existingQuickLink,  // Preserve action, href, style, etc.
                          value: finalText       // Only update the text value
                        }
                        console.log(`PLAYGROUND: Updated quickLink[${quickLinkIndex}]:`, updatedData.quickLinks[quickLinkIndex])
                        console.log(`PLAYGROUND: Action preserved:`, updatedData.quickLinks[quickLinkIndex].action ? 'YES' : 'NO')
                      } else {
                        console.error(`PLAYGROUND: QuickLink[${quickLinkIndex}] not found in updatedData.quickLinks`)
                      }
                    } else {
                      console.error(`PLAYGROUND: Could not extract quickLink index from path: ${currentTextPath}`)
                    }
                  } else {
                    console.log(`PLAYGROUND: Non-navItem/quickLink update, using setValueByPath`)
                    // For non-navItem/quickLink updates, use the original setValueByPath
                    setValueByPath(updatedData, currentTextPath, finalText)
                  }
                  
                  console.log(`PLAYGROUND: Final updated data being sent to Redux:`, updatedData)
                  
                  // Use shared component update action
                  dispatch(updateSharedComponent({
                    componentId: component.component_id,
                    componentName: componentName,
                    data: updatedData,
                    properties: component.properties,
                    ai_instructions: component.ai_instructions
                  }))
                } else {
                  // Regular component update (non-shared)
                  const updatedPages = JSON.parse(JSON.stringify(pages))
                  const updatedComponent = updatedPages[currentPage].components[currentComponent]
                  setValueByPath(updatedComponent.data, currentTextPath, finalText)
                  dispatch(setPages(updatedPages))
                }
              }
              isEditing = false
            }
            
            // Handle Enter key to save and exit
            const handleKeyDown = (e: KeyboardEvent) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                editableElement?.blur()
              }
            }
            
            editableElement.addEventListener('keydown', handleKeyDown)
            editableElement.addEventListener('blur', () => {
              saveChanges()
              if (editableElement) {
                editableElement.contentEditable = 'false'
                editableElement.style.outline = 'none'
                editableElement.removeEventListener('input', handleTextChange)
                editableElement.removeEventListener('keydown', handleKeyDown)
              }
            })
          }
          
          // Check if this specific element has button actions based on the text path
          const hasButtonAction = pages && currentPage !== null && currentComponent !== null && currentTextPath ? (() => {
            const component = pages[currentPage].components[currentComponent]
            
            console.log('DEBUG hasButtonAction check:', {
              currentTextPath,
              componentName: component.component?.name,
              socialLinks: component.data.socialLinks
            })
            
            // Check if the clicked element is a button or has an action
            if (currentTextPath.includes('buttonAction') || 
                currentTextPath.includes('ctaButton') ||
                currentTextPath.includes('ctaButtons')) {
              console.log('DEBUG: Found button action element')
              return true
            }
            
            // Check if it's a nav item with action
            if (currentTextPath.includes('navItems')) {
              // Extract the index from the path like "navItems[0].value"
              const match = currentTextPath.match(/navItems\[(\d+)\]/)
              if (match) {
                const index = parseInt(match[1])
                const navItem = component.data.navItems?.[index]
                console.log('DEBUG: Found navItem:', navItem)
                return !!(navItem?.action || navItem?.href)
              }
            }
            
            // Check if it's a quick link with action
            if (currentTextPath.includes('quickLinks')) {
              const match = currentTextPath.match(/quickLinks\[(\d+)\]/)
              if (match) {
                const index = parseInt(match[1])
                const quickLink = component.data.quickLinks?.[index]
                console.log('DEBUG: Found quickLink:', quickLink)
                return !!(quickLink?.action || quickLink?.href)
              }
            }
            
            // Check if it's a social link with action
            if (currentTextPath.includes('socialLinks')) {
              const match = currentTextPath.match(/socialLinks\[(\d+)\]/)
              if (match) {
                const index = parseInt(match[1])
                const socialLink = component.data.socialLinks?.[index]
                console.log('DEBUG: Found socialLink:', socialLink, 'hasAction:', !!(socialLink?.action || socialLink?.href))
                // Always return true for social links so the action button appears
                // The user can then set up actions if they don't exist
                return true
              }
            }
            
            // Check for primaryButton with action
            if (currentTextPath.includes('primaryButton')) {
              return true
            }

            // Check for secondaryButton with action
            if (currentTextPath.includes('secondaryButton')) {
              return true
            }

            // Check for discoverButton with action (Whatwedo component)
            if (currentTextPath.includes('discoverButton')) {
              console.log('DEBUG: Found discoverButton action for:', currentTextPath)
              return true
            }

            // Check for seeAllButton with action (LatestBlog, Services components)
            if (currentTextPath.includes('seeAllButton')) {
              console.log('DEBUG: Found seeAllButton action for:', currentTextPath)
              return true
            }

            // Check for contactButton with action (WhyChooseUs component)
            if (currentTextPath.includes('contactButton')) {
              return true
            }

            // Check for moreAboutButton with action (About component)
            if (currentTextPath.includes('moreAboutButton')) {
              console.log('DEBUG: Found moreAboutButton action for:', currentTextPath)
              return true
            }

            // Check for allTestimonialButton with action (Testimonials component)
            if (currentTextPath.includes('allTestimonialButton')) {
              return true
            }

            // Check for readMoreText with action (Services component)
            if (currentTextPath.includes('readMoreText')) {
              return true
            }
            
            console.log('DEBUG: No button action found for path:', currentTextPath)
            return false
          })() : false

          setToolbarPosition({ x, y })
          setToolbarElementData({
            componentIndex: currentComponent,
            textPath: currentTextPath,
            stylePath: currentStylePath,
            elementRect: rect,
            hasButtonAction
          })
          setInlineToolbarVisible(true)
        }
      }
      
      // Keep modal closed when using inline toolbar
      setModalOpen(false)
      dispatch(setEditModalOpen(false))
    } else {
      console.log('Closing inline toolbar - no valid selection')
      setInlineToolbarVisible(false)
      setModalOpen(false)
      dispatch(setEditModalOpen(false))
    }
  }, [currentTextPath, currentStylePath, currentComponent, currentComponentLevel, elementClickTimestamp, dispatch, editMode])

  // Also sync modalOpen with editModalOpen - if editModalOpen becomes false, close modal completely
  useEffect(() => {
    if (!editModalOpen && modalOpen) {
      setModalOpen(false)
    }
  }, [editModalOpen, modalOpen])

  const shadowHostRef = useRef<HTMLDivElement>(null)

  // Use modularized createIsolatedPlayground
  const createIsolatedPlaygroundCb = useCallback(() => {
    createIsolatedPlayground(shadowHostRef, setReactRoot)
  }, [])

  // Load component in shadow DOM
  const loadDynamicComponent = useCallback(
    (url: any, props: unknown = {}) => {
      if (!reactRoot) {
        console.warn('React root not ready yet')
        return
      }

      // setComponentUrl(url)
      // setComponentProps(props)

      console.log('🚀 Loading dynamic component in shadow DOM:', url)

      // Render component in shadow DOM
      // reactRoot.render(
      return (
        <DynamicComponentLoader
          url={url}
          props={props}
          onSuccess={(loadedUrl) => {
            console.log('✅ Component rendered in shadow DOM:', loadedUrl)
          }}
          onError={(error, failedUrl) => {
            console.error('❌ Component failed to render in shadow DOM:', error, failedUrl)
            // Show error in shadow DOM
            reactRoot.render(
              <div
                style={{
                  color: '#dc2626',
                  background: '#fef2f2',
                  padding: '1rem',
                  // borderRadius: '0.5rem',
                  border: '1px solid #fecaca'
                }}
              >
                <strong>Component Load Error:</strong> {failedUrl}
                <div style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>{error.message}</div>
              </div>
            )
          }}
        />
      )
      // );
    },
    [reactRoot]
  )

  useEffect(() => {
    // API state management
    dispatch(setLoading(isLoading))
    if (error) dispatch(setError(error))
    if (result && !pages.length) {
      const { pages: resultPages, ...rest } = result?.data
      dispatch(setProject(rest))
      // Automatically populate navigation actions for all pages
      const pagesWithActions = populateNavigationActions(resultPages);
      console.log("AI pages structure:", JSON.stringify(resultPages, null, 2));
      console.log("Pages with actions:", JSON.stringify(pagesWithActions, null, 2));
      // Set the first palette for all components if not set
              const defaultPalette = COLOR_PALETTES[currentPaletteIndex] || COLOR_PALETTES[0];
      // Deep clone pages to avoid mutation
      const updatedPages = pagesWithActions.map(page => ({
        ...page,
        components: page.components.map((component: any) => {
          const extraStyles = component.data.extraStyles || {};
          // Only set if not already set
          if (!extraStyles.colors || Object.keys(extraStyles.colors).length === 0) {
            // Assign specific background colors based on component name
            let backgroundColor = defaultPalette.colors[2]; // Default white
            let textColor = defaultPalette.textColors[2]; // Default text color for white background
            const componentName = component.component?.name;
            
            if (componentName === 'About' || componentName === 'Testimonials') {
              backgroundColor = defaultPalette.colors[1]; // Light background
              textColor = defaultPalette.textColors[1]; // Text color for light background
            } else if (componentName === 'Projects') {
              backgroundColor = defaultPalette.colors[2]; // White background
              textColor = defaultPalette.textColors[2]; // Text color for white background
            }
            
            // Update text colors in style properties for all text elements
            const updatedComponent = { ...component };
            
            // Function to recursively update text colors in component data
            const updateTextColors = (obj: any, path: string = ''): any => {
              if (obj && typeof obj === 'object') {
                if (Array.isArray(obj)) {
                  // Handle arrays
                  return obj.map((item, index) => updateTextColors(item, `${path}[${index}]`));
                } else {
                  // Handle objects
                  const newObj = { ...obj };
                  Object.keys(newObj).forEach(key => {
                    const currentPath = path ? `${path}.${key}` : key;
                    const value = newObj[key];
                    
                    if (value && typeof value === 'object') {
                      // Check if this is a style object
                      if (key === 'style') {
                        // Determine appropriate text color
                        let appropriateTextColor = textColor;
                        if (componentName === 'Hero') {
                          // Hero has overlay, keep white text for visibility
                          appropriateTextColor = '#ffffff';
                        }
                        
                        // Create new style object with updated colors
                        const newStyle = { ...value };
                        
                        // Update existing color or set default color for text elements
                        if (newStyle.color) {
                          // Update existing color
                          newStyle.color = appropriateTextColor;
                        } else {
                          // Check if this is a text element by looking at the path
                          const isTextElement = currentPath.includes('title') || 
                                              currentPath.includes('description') || 
                                              currentPath.includes('subtitle') ||
                                              currentPath.includes('sectionTitle') ||
                                              currentPath.includes('buttonText') ||
                                              currentPath.includes('category') ||
                                              currentPath.includes('price');
                          
                          if (isTextElement) {
                            // Set default color for text elements that don't have one
                            newStyle.color = appropriateTextColor;
                          }
                        }
                        
                        newObj[key] = newStyle;
                      } else {
                        // Recursively process nested objects
                        newObj[key] = updateTextColors(value, currentPath);
                      }
                    }
                  });
                  return newObj;
                }
              }
              return obj;
            };
            
            // Update text colors in the component data
            const updatedData = updateTextColors(updatedComponent.data);
            
            return {
              ...updatedComponent,
              data: {
                ...updatedData,
                extraStyles: {
                  ...extraStyles,
                  colors: {
                    primary: defaultPalette.colors[0], // Primary color for buttons
                    background: backgroundColor,
                    text: defaultPalette.text, // Use simple text color from palette
                    buttonText: defaultPalette.buttonTextColor || defaultPalette.textColors[0], // Use specific button text color if available
                    foreground: defaultPalette.text, // Update foreground color used by many text elements
                    cardBackground: defaultPalette.isDark ? '#374151' : '#ffffff', // Dynamic card background
                    cardText: defaultPalette.text // Use theme text color for cards
                  }
                }
              }
            }
          }
          return component;
        })
      }));
      dispatch(setPages(updatedPages));
      if (pagesWithActions && pagesWithActions.length > 0) {
        // Find the home page (slug "home" or "/") and set it as current page
        const homePageIndex = pagesWithActions.findIndex(page => 
          page.slug === 'home' || page.slug === '/' || page.name?.toLowerCase() === 'home'
        );
        dispatch(setCurrentPage(homePageIndex >= 0 ? homePageIndex : 0))
      }
    }

    // Create isolated playground on mount
    createIsolatedPlaygroundCb()

    // Setup event delegation for both edit and preview modes
    // In edit mode: full editing functionality + actions
    // In preview mode: only actions (no editing)
    // No need for click event capture since we always position at end
    
    const cleanup = setupEditableElementEventDelegation(shadowHostRef, dispatch, { pages, currentPage, editMode })
    
    // Update the stored state whenever pages or currentPage changes
    if (typeof window !== 'undefined') {
      (window as any).__BUILDER_STATE__ = { pages, currentPage, editMode }
    }

    // Inject analytics and integrations if project settings are available
    if (shadowHostRef.current?.shadowRoot && project?.settings) {
      injectProjectAnalytics(shadowHostRef.current.shadowRoot, project.settings)
    }

    // Cleanup function to remove shadow DOM and event listeners
    return () => {
      if (reactRoot) {
        reactRoot.unmount()
      }
      if (shadowHostRef.current?.shadowRoot) {
        shadowHostRef.current.shadowRoot.innerHTML = ''
      }
      if (cleanup) cleanup()
    }
  }, [createIsolatedPlaygroundCb, result, isLoading, error, dispatch, editMode])

  // Re-render shadow DOM components whenever pages, project, or currentPage changes
  useEffect(() => {
    if (reactRoot && project && pages) {
      // Load Font Awesome CSS into Shadow DOM for components that need it
      const shadowRoot = shadowHostRef.current?.shadowRoot
      if (shadowRoot) {
        loadFontAwesome(shadowRoot, '6.0.0')
      }
      const currentPageData = pages?.[currentPage!]
      const formatCdnUrl = (url: string) => import.meta.env.VITE_S3_BASE_URL + url

      const currentShadowRoot = shadowHostRef.current?.shadowRoot
      if (currentShadowRoot) {
        loadExternalStyles(currentShadowRoot, "https://cdn.jsdelivr.net/npm/tailwindcss/preflight.css")
      }

      // Create font families mapping first
      const fontFamilies: Record<string, { primary: string; secondary: string }> = {
        minimalistic: { primary: "'Inter', sans-serif", secondary: "'Inter', sans-serif" },
        elegant: { primary: "'Playfair Display', serif", secondary: "'Playfair Display', serif" },
        bold: { primary: "'Montserrat', sans-serif", secondary: "'Montserrat', sans-serif" },
        luxury: { primary: "'Crimson Text', serif", secondary: "'Crimson Text', serif" },
        tech: { primary: "'JetBrains Mono', monospace", secondary: "'JetBrains Mono', monospace" },
        creative: { primary: "'Poppins', sans-serif", secondary: "'Poppins', sans-serif" },
        professional: { primary: "'Roboto', sans-serif", secondary: "'Roboto', sans-serif" },
        artistic: { primary: "'Dancing Script', cursive", secondary: "'Dancing Script', cursive" },
        editorial: { primary: "'Merriweather', serif", secondary: "'Merriweather', serif" },
        display: { primary: "'Oswald', sans-serif", secondary: "'Oswald', sans-serif" },
        vintage: { primary: "'Abril Fatface', cursive", secondary: "'Abril Fatface', cursive" },
        modern: { primary: "'Work Sans', sans-serif", secondary: "'Work Sans', sans-serif" },
        casual: { primary: "'Nunito', sans-serif", secondary: "'Nunito', sans-serif" },
        corporate: { primary: "'Source Sans Pro', sans-serif", secondary: "'Source Sans Pro', sans-serif" },
        geometric: { primary: "'Raleway', sans-serif", secondary: "'Raleway', sans-serif" },
        handwritten: { primary: "'Kalam', cursive", secondary: "'Kalam', cursive" },
        condensed: { primary: "'Fjalla One', sans-serif", secondary: "'Fjalla One', sans-serif" },
        'serif-classic': { primary: "'Libre Baskerville', serif", secondary: "'Libre Baskerville', serif" },
        futuristic: { primary: "'Orbitron', sans-serif", secondary: "'Orbitron', sans-serif" },
        playful: { primary: "'Quicksand', sans-serif", secondary: "'Quicksand', sans-serif" }
      };

      // Load Google Fonts based on project font_style
      const fontUrls: Record<string, string> = {
        minimalistic: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap",
        elegant: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600;700;800;900&display=swap",
        bold: "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap",
        luxury: "https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&display=swap",
        tech: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700;800&display=swap",
        creative: "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap",
        professional: "https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&display=swap",
        artistic: "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&display=swap",
        editorial: "https://fonts.googleapis.com/css2?family=Merriweather:wght@300;400;700;900&display=swap",
        display: "https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&display=swap",
        vintage: "https://fonts.googleapis.com/css2?family=Abril+Fatface&display=swap",
        modern: "https://fonts.googleapis.com/css2?family=Work+Sans:wght@300;400;500;600;700;800;900&display=swap",
        casual: "https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;500;600;700;800;900&display=swap",
        corporate: "https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@300;400;600;700;900&display=swap",
        geometric: "https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;500;600;700;800;900&display=swap",
        handwritten: "https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&display=swap",
        condensed: "https://fonts.googleapis.com/css2?family=Fjalla+One&display=swap",
        'serif-classic': "https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&display=swap",
        futuristic: "https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&display=swap",
        playful: "https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&display=swap"
      };
      
      // Inject global font styles to apply to all text elements
      const selectedFont = fontFamilies[project.font_style] || fontFamilies['minimalistic'];
      
      const fontUrl = fontUrls[project.font_style] || fontUrls['minimalistic'];
      if (fontUrl) {
        // Force reload font by adding timestamp to prevent caching
        const timestampedUrl = `${fontUrl}&t=${Date.now()}`;
        
        // Load font into main document head (required for proper font loading)
        const existingMainDocFont = document.head.querySelector(`link[href*="${project.font_style}"]`);
        if (existingMainDocFont) {
          existingMainDocFont.remove();
        }
        
        const mainDocLink = document.createElement('link');
        mainDocLink.rel = 'stylesheet';
        mainDocLink.href = timestampedUrl;
        mainDocLink.id = `font-${project.font_style}`;
        document.head.appendChild(mainDocLink);
        
        // Also load into shadow DOM
        if (currentShadowRoot) {
          loadExternalStyles(currentShadowRoot, timestampedUrl);
        }
        
        // Also load fonts into iframe documents if we're in iframe mode
        const iframeElements = document.querySelectorAll('iframe');
        iframeElements.forEach(iframe => {
          try {
            const iframeDoc = iframe.contentDocument;
            if (iframeDoc && iframeDoc.head) {
              // Check if font is already loaded in this iframe
              const existingIframeFont = iframeDoc.head.querySelector(`link[href*="${project.font_style}"]`);
              if (!existingIframeFont) {
                const iframeLink = document.createElement('link');
                iframeLink.rel = 'stylesheet';
                iframeLink.href = timestampedUrl;
                iframeLink.id = `font-${project.font_style}`;
                iframeDoc.head.appendChild(iframeLink);
                console.log('Font loaded into iframe document');
              }
            }
          } catch (error) {
            // Cross-origin iframe, skip
            console.log('Cannot access iframe document (cross-origin)');
          }
        });
        
        console.log('Loading font for', project.font_style, ':', timestampedUrl);
        console.log('Font loaded into main document, shadow DOM, and iframes');
      }
      console.log('Applying font style:', project.font_style, 'Font family:', selectedFont.primary);
      
      const globalFontStyles = `
        /* Force font loading and application with higher specificity */
        :host * {
          font-family: ${selectedFont.primary} !important;
        }
        
        /* Specific element targeting */
        *:not(.fas):not(.far):not(.fab):not(.fa):not(i[class*="fa-"]) {
          font-family: ${selectedFont.primary} !important;
        }
        
        /* Headings */
        h1, h2, h3, h4, h5, h6 {
          font-family: ${selectedFont.primary} !important;
        }
        
        /* Text elements */
        p, span:not(.fas):not(.far):not(.fab):not(.fa):not(i[class*="fa-"]), div, button, a, li, td, th {
          font-family: ${selectedFont.primary} !important;
        }
        
        /* Component specific overrides */
        [data-component] * {
          font-family: ${selectedFont.primary} !important;
        }
        /* Ensure Font Awesome icons use correct font */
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
        }
        .far {
          font-weight: 400 !important;
        }
        .fab {
          font-weight: 400 !important;
          font-family: "Font Awesome 6 Brands" !important;
        }
        /* Fix for tall rectangles - ensure proper sizing */
        i.fas, i.far, i.fab, i.fa, i[class*="fa-"] {
          width: auto !important;
          height: auto !important;
          min-width: unset !important;
          min-height: unset !important;
          max-width: none !important;
          max-height: none !important;
          vertical-align: baseline !important;
        }
      `;
      
      // Inject the styles into shadow DOM
      const fontShadowRoot = shadowHostRef.current?.shadowRoot;
      if (fontShadowRoot) {
        // Remove existing font style if any
        const existingFontStyle = fontShadowRoot.querySelector('#global-font-style');
        if (existingFontStyle) {
          existingFontStyle.remove();
        }
        
        // Add new font style
        const styleElement = document.createElement('style');
        styleElement.id = 'global-font-style';
        styleElement.textContent = globalFontStyles;
        fontShadowRoot.appendChild(styleElement);
      }

      // Load CSS for all components
      if (currentShadowRoot) {
        currentPageData?.components?.forEach((component) => {
          const cssUrl = formatCdnUrl(component?.component?.cdn_paths?.external?.css || '')
          if (cssUrl) {
            loadExternalStyles(currentShadowRoot, cssUrl)
          }
        })
      }

      // Sort components by order_index before rendering (create new array to avoid mutation)
      const sortedComponents = currentPageData?.components ? 
        [...currentPageData.components].sort((a, b) => a.order_index - b.order_index) : [];

      // Create base extraStyles that can be overridden by component-specific styles
      const selectedPalette = COLOR_PALETTES[currentPaletteIndex] || COLOR_PALETTES[0];
      const baseExtraStyles = {
        colors: {
          primary: selectedPalette.colors[0], // Lime green from palette
          secondary: selectedPalette.colors[1], 
          background: selectedPalette.colors[2], 
          foreground: selectedPalette.text, // Use simple text from palette
          accent: selectedPalette.colors[0], // Same as primary
          text: selectedPalette.text, // Use simple text from palette
          textSecondary: selectedPalette.textColors[2] // Lime for secondary text
        },
        extraColors: {},
        fonts: fontFamilies[project.font_style] || fontFamilies['minimalistic']
      };

      // Render components based on their order_index
      const pageComponents = sortedComponents?.map((component, index) => {
        // Merge base extraStyles with component-specific extraStyles
        const componentExtraStyles = component.data.extraStyles || {};
        const mergedExtraStyles = {
          colors: {
            ...baseExtraStyles.colors,
            ...(componentExtraStyles.colors || {})
          },
          extraColors: {
            ...baseExtraStyles.extraColors,
            ...(componentExtraStyles.extraColors || {})
          },
          fonts: componentExtraStyles.fonts || baseExtraStyles.fonts,
          borderRadius: componentExtraStyles.borderRadius || 'semi-rounded'
        };

        // Inject component-specific icon color styling
        const iconColor = mergedExtraStyles.colors.iconColor || mergedExtraStyles.colors.primary || '#000000';
        
        // Get border radius value based on style
        const getBorderRadius = (style: string) => {
          switch (style) {
            case 'square': return '0px';
            case 'semi-rounded': return '8px';
            case 'rounded': return '24px';
            default: return '8px';
          }
        };
        
        const borderRadiusValue = getBorderRadius(mergedExtraStyles.borderRadius);
        
        const componentIconStyles = `
          [data-component-index="${index}"] .fas, 
          [data-component-index="${index}"] .far, 
          [data-component-index="${index}"] .fab, 
          [data-component-index="${index}"] .fa, 
          [data-component-index="${index}"] i[class*="fa-"] {
            color: ${iconColor} !important;
          }
        `;
        
        // Inject component-specific card styling to override bg-white
        // Use theme-appropriate card colors: light cards for light themes, dark cards for dark themes
        const palette = COLOR_PALETTES[currentPaletteIndex] || COLOR_PALETTES[0];
        const cardBackground = palette.isDark ? '#374151' : '#ffffff'; // Dark cards for dark themes, light cards for light themes
        const cardTextColor = palette.text; // Use the same text color as the theme
        
        // Debug logging
        console.log(`Component ${index} (${component?.component?.name}):`, {
          cardBackground,
          cardTextColor,
          allColors: mergedExtraStyles.colors
        });
        
        // Only apply these styles to Template 2 (template_id = "template2")
        console.log('PLAYGROUND: Current template_id:', project?.template_id, 'Type:', typeof project?.template_id);
        const isTemplate2 = project?.template_id === "template2";
        
        // Rules that should apply to both templates for better dark theme support
        const sharedStyles = `
          /* Card backgrounds - apply to both templates */
          [data-component-index="${index}"] .bg-white {
            background-color: ${cardBackground} !important;
            color: ${cardTextColor} !important;
          }
          /* Navbar text colors - apply to both templates */
          [data-component-index="${index}"][data-component="Navbar"] a,
          [data-component-index="${index}"][data-component="Navbar"] button,
          [data-component-index="${index}"][data-component="Navbar"] span {
            color: ${cardTextColor} !important;
          }
        `;
        
        // Template-specific shared styles
        const template1SharedStyles = project?.template_id === "template1" ? `
          /* Only apply gray text overrides to Template 1 if no inline styles exist */
          [data-component-index="${index}"] .text-gray-700:not([style*="color"]) {
            color: ${cardTextColor} !important;
          }
          [data-component-index="${index}"] .text-gray-600:not([style*="color"]) {
            color: ${cardTextColor} !important;
          }
          [data-component-index="${index}"] .text-gray-800:not([style*="color"]) {
            color: ${cardTextColor} !important;
          }
        ` : `
          /* Apply gray text overrides to Template 2 always */
          [data-component-index="${index}"] .text-gray-700 {
            color: ${cardTextColor} !important;
          }
          [data-component-index="${index}"] .text-gray-600 {
            color: ${cardTextColor} !important;
          }
          [data-component-index="${index}"] .text-gray-800 {
            color: ${cardTextColor} !important;
          }
        `;
        
        const componentCardStyles = isTemplate2 ? `
          /* Override hardcoded card backgrounds - target common card patterns (Template 2 only) */
          [data-component-index="${index}"] div[style*="background-color: rgba(27, 27, 27"],
          [data-component-index="${index}"] div[style*="background-color: rgb(27, 27, 27"],
          [data-component-index="${index}"] div[style*="background-color: rgba(0, 0, 0"],
          [data-component-index="${index}"] div[style*="background-color: rgb(0, 0, 0"],
          [data-component-index="${index}"] div[style*="background-color: rgb(55, 65, 81"],
          [data-component-index="${index}"] div[style*="background-color: rgb(105, 114, 125"],
          [data-component-index="${index}"] .bg-black,
          [data-component-index="${index}"] .bg-gray-900,
          [data-component-index="${index}"] .bg-gray-800,
          [data-component-index="${index}"] .bg-black\\/60,
          [data-component-index="${index}"] .bg-white {
            background-color: ${cardBackground} !important;
            color: ${cardTextColor} !important;
          }
          /* Target backdrop-blur cards specifically (Template 2 only) */
          [data-component-index="${index}"] .backdrop-blur-sm,
          [data-component-index="${index}"] .backdrop-blur {
            background-color: ${cardBackground} !important;
            color: ${cardTextColor} !important;
          }
          /* Target buttons with hardcoded backgrounds (Template 2 only) */
          [data-component-index="${index}"] button[style*="background-color: rgb(105, 114, 125"],
          [data-component-index="${index}"] button[style*="background-color: rgb(69, 72, 125"] {
            background-color: ${cardBackground} !important;
            color: ${cardTextColor} !important;
          }
          /* Force text color for all text elements in this component (Template 2 only) */
          [data-component-index="${index}"] p,
          [data-component-index="${index}"] h1,
          [data-component-index="${index}"] h2,
          [data-component-index="${index}"] h3,
          [data-component-index="${index}"] h4,
          [data-component-index="${index}"] h5,
          [data-component-index="${index}"] h6,
          [data-component-index="${index}"] span:not(.fas):not(.far):not(.fab):not(.fa):not(i[class*="fa-"]),
          [data-component-index="${index}"] div:not([class*="bg-"]),
          [data-component-index="${index}"] a,
          [data-component-index="${index}"] li {
            color: ${cardTextColor};
          }
          /* Override testimonial text colors specifically (Template 2 only) */
          [data-component-index="${index}"] .text-gray-700 {
            color: ${cardTextColor} !important;
          }
          [data-component-index="${index}"] .text-gray-600 {
            color: ${cardTextColor} !important;
          }
          /* Override price tag background and text in Projects component (Template 2 only) */
          [data-component-index="${index}"] .bg-white\\/90,
          [data-component-index="${index}"] [class*="bg-white"] {
            background-color: ${palette.isDark ? 'rgba(55, 65, 81, 0.9)' : 'rgba(255, 255, 255, 0.9)'} !important;
            color: ${palette.text} !important;
          }
          /* Override text-gray-800 class in price tags (Template 2 only) */
          [data-component-index="${index}"] .text-gray-800 {
            color: ${COLOR_PALETTES[currentPaletteIndex]?.isDark ? '#F8F9FA' : '#1e293b'} !important;
          }
          
          /* Force white for all states including hover (Template 2 only) */
          [data-component-index="${index}"] .edit-icon:hover,
          [data-component-index="${index}"] [class*="edit"]:hover,
          [data-component-index="${index}"] [class*="plus"]:hover,
          [data-component-index="${index}"] .lucide:hover,
          [data-component-index="${index}"] svg:hover {
            color: #ffffff !important;
            fill: #ffffff !important;
            stroke: #ffffff !important;
          }
          /* Footer text should be white, but exclude company name and elements with custom colors (Template 2 only) */
          [data-component-index="${index}"][data-component="Footer"] p,
          [data-component-index="${index}"][data-component="Footer"] span,
          [data-component-index="${index}"][data-component="Footer"] a,
          [data-component-index="${index}"][data-component="Footer"] li {
            color: ${mergedExtraStyles.colors.footerText} !important;
          }
          /* Specifically target description text in footer (Template 2 only) */
          [data-component-index="${index}"][data-component="Footer"] [data-element-type*="description"] {
            color: ${mergedExtraStyles.colors.footerText} !important;
          }
          
          /* Button and Card border radius styling (Template 2 only) */
          [data-component-index="${index}"] button,
          [data-component-index="${index}"] .btn,
          [data-component-index="${index}"] a[class*="bg-"],
          [data-component-index="${index}"] [class*="button"],
          [data-component-index="${index}"] .card,
          [data-component-index="${index}"] [class*="rounded"],
          [data-component-index="${index}"] [class*="shadow"],
          [data-component-index="${index}"] .bg-white,
          [data-component-index="${index}"] .bg-gray-50,
          [data-component-index="${index}"] .bg-slate-50,
          [data-component-index="${index}"] [class*="bg-white"],
          [data-component-index="${index}"] [class*="border"],
          [data-component-index="${index}"] .overflow-hidden {
            border-radius: ${borderRadiusValue} !important;
          }
        ` : '';
        
        // Inject the component-specific styles
        const shadowRoot = shadowHostRef.current?.shadowRoot;
        if (shadowRoot) {
          const existingIconStyle = shadowRoot.querySelector(`#icon-style-${index}`);
          if (existingIconStyle) {
            existingIconStyle.remove();
          }
          
          const existingCardStyle = shadowRoot.querySelector(`#card-style-${index}`);
          if (existingCardStyle) {
            existingCardStyle.remove();
          }
          
          const iconStyleElement = document.createElement('style');
          iconStyleElement.id = `icon-style-${index}`;
          iconStyleElement.textContent = componentIconStyles;
          shadowRoot.appendChild(iconStyleElement);
          
          const cardStyleElement = document.createElement('style');
          cardStyleElement.id = `card-style-${index}`;
          cardStyleElement.textContent = sharedStyles + template1SharedStyles + componentCardStyles;
          shadowRoot.appendChild(cardStyleElement);
          
          // Also directly override inline styles with JavaScript
          setTimeout(() => {
            const componentElement = shadowRoot.querySelector(`[data-component-index="${index}"]`);
            if (componentElement) {
              // Find all elements with hardcoded dark backgrounds
              const darkCardSelectors = [
                'div[style*="background-color: rgba(27, 27, 27"]',
                'div[style*="background-color: rgb(27, 27, 27"]', 
                'div[style*="background-color: rgba(0, 0, 0"]',
                'div[style*="background-color: rgb(0, 0, 0"]',
                'div[style*="background-color: rgb(55, 65, 81"]',
                'div[style*="background-color: rgb(105, 114, 125"]',
                'button[style*="background-color: rgb(105, 114, 125"]',
                'button[style*="background-color: rgb(69, 72, 125"]',
                '.bg-black',
                '.bg-gray-900', 
                '.bg-gray-800',
                '.bg-black\\/60',
                '.backdrop-blur-sm',
                '.backdrop-blur'
              ];
              
              darkCardSelectors.forEach(selector => {
                const elements = componentElement.querySelectorAll(selector);
                elements.forEach((el: HTMLElement) => {
                  el.style.backgroundColor = cardBackground;
                  el.style.color = cardTextColor;
                });
              });
            }
          }, 100);
        }

        console.log(`PLAYGROUND: Passing extraStyles to ${component?.component?.name}:`, mergedExtraStyles);
        console.log(`PLAYGROUND: ${component?.component?.name} colors.primary:`, mergedExtraStyles.colors.primary);
        
        // Get the latest data for shared components (navbar/footer)
        const getLatestComponentData = (component: any) => {
          const componentName = component?.component?.name
          const isSharedComponent = componentName === 'Navbar' || componentName === 'navbar_section' || 
                                  componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section'
          
          if (isSharedComponent && currentPage !== null) {
            // For shared components, find the component with the most navItems/content (most up-to-date)
            let latestComponent = null
            let maxItems = -1
            
            for (const page of pages) {
              const pageComponent = page.components.find(comp => comp.component_id === component.component_id)
              if (pageComponent) {
                const itemCount = pageComponent.data.navItems?.length || pageComponent.data.quickLinks?.length || 0
                if (itemCount > maxItems) {
                  maxItems = itemCount
                  latestComponent = pageComponent
                }
              }
            }
            
            if (latestComponent) {
              console.log(`PLAYGROUND: Using latest ${componentName} data with ${maxItems} items from most updated page`)
              return latestComponent.data
            }
          }
          
          // For non-shared components, use the original data
          return component.data
        }
        
        const componentData = getLatestComponentData(component)
        
        return (
          <div
            key={component.id}
            data-component={component?.component?.name}
            data-component-index={index}
            data-component-id={component.id}
          >
            {loadDynamicComponent(formatCdnUrl(component?.component?.cdn_paths?.external?.js), {
              ...componentData,
              ...(component?.component?.name === "Navbar" ? { currentPage, pages, projectId, apiBaseUrl: "http://103.206.101.254:8031" } : {}),
              projectId: projectId,
              apiBaseUrl: "http://103.206.101.254:8031",
              extraStyles: mergedExtraStyles,
              projectSettings: project?.settings || project?.projectSettings
            })}
          </div>
        )
      })
      if (pageComponents && reactRoot) {
        try {
          reactRoot.render(<Fragment>{pageComponents}</Fragment>)
          console.log('Components loaded in shadow DOM with projectId:', projectId)
        } catch (error) {
          console.error('Failed to render components in shadow DOM:', error)
        }
      } else {
        console.warn('No components to load or React root not available')
      }
    }
  }, [reactRoot, loadDynamicComponent, project, pages, currentPage])

  const injectStyles = (styles: string) => {
    const shadowRoot = shadowHostRef.current?.shadowRoot
    if (!shadowRoot) return

    const styleElement = document.createElement('style')
    styleElement.textContent = styles
    shadowRoot.appendChild(styleElement)
    console.log('🎨 Styles injected into shadow DOM')
  }

  // Add method to load external stylesheets (keeping for backward compatibility)
  const loadExternalStylesLegacy = (href: string) => {
    const shadowRoot = shadowHostRef.current?.shadowRoot
    if (!shadowRoot) return

    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = href
    link.onload = () => console.log('External CSS loaded:', href)
    link.onerror = () => console.error('Failed to load CSS:', href)
    shadowRoot.appendChild(link)
  }

  // Expose API for external use
  useEffect(() => {
    (window as any).playgroundAPI = {
      loadComponent: loadDynamicComponent,
      injectStyles,
      loadExternalStyles: loadExternalStylesLegacy
    }
  }, [loadDynamicComponent])

  // Update builder state whenever pages or currentPage changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).__BUILDER_STATE__ = { pages, currentPage, editMode }
      console.log('DEBUG: Updated builder state:', { pages: pages.length, currentPage, editMode })
    }
  }, [pages, currentPage, editMode])

  // Separate effect to refresh navigation actions when pages structure changes
  // This runs only when the number of pages changes or page IDs change
  useEffect(() => {
    if (pages.length > 0) {
      const pageIds = pages.map(p => p.id).join(',')
      const lastPageIds = (window as any).__LAST_PAGE_IDS__
      
      // Only refresh if page structure actually changed
      if (lastPageIds !== pageIds) {
        console.log('DEBUG: Page structure changed, refreshing navigation actions')
        ;(window as any).__LAST_PAGE_IDS__ = pageIds
        
        const updatedPages = populateNavigationActions(pages)
        
        // Check if actions were actually updated
        const hasChanges = updatedPages.some((page, pageIndex) => {
          const originalPage = pages[pageIndex]
          return JSON.stringify(page.components) !== JSON.stringify(originalPage.components)
        })
        
        if (hasChanges) {
          console.log('DEBUG: Navigation actions updated, dispatching new pages')
          dispatch(setPages(updatedPages))
        }
      }
    }
  }, [pages.length, dispatch])


  // Handler to close modal and reset currentElement/currentComponent
  const handleModalClose = () => {
    console.log('Playground handleModalClose called')
    setModalOpen(false)
    dispatch(setEditModalOpen(false))
    dispatch(setCurrentElement({ 
      currentTextPath: null, 
      currentStylePath: null, 
      currentComponent: null, 
      currentComponentLevel: false 
    }))
    console.log('Playground modal closed and state reset')
    
    // Force event handlers to refresh by triggering a re-setup
    setTimeout(() => {
      console.log('Forcing event handler refresh')
      // Force a page re-render to reset event handlers
      window.dispatchEvent(new Event('resize'))
    }, 150)
  }

  // Handler to close inline toolbar and reset currentElement/currentComponent
  const handleInlineToolbarClose = () => {
    console.log('Playground handleInlineToolbarClose called')
    
    // Disable contentEditable and remove outline from any active element
    const shadowRoot = shadowHostRef.current?.shadowRoot
    if (shadowRoot) {
      const editableElements = shadowRoot.querySelectorAll('[contenteditable="true"]')
      editableElements.forEach(element => {
        const htmlElement = element as HTMLElement
        htmlElement.contentEditable = 'false'
        htmlElement.style.outline = 'none'
        htmlElement.blur()
      })
    }
    
    setInlineToolbarVisible(false)
    dispatch(setCurrentElement({ 
      currentTextPath: null, 
      currentStylePath: null, 
      currentComponent: null, 
      currentComponentLevel: false 
    }))
    console.log('Inline toolbar closed and state reset')
  }

  // Handler to close component properties panel

  const currentPaletteIndex = useAppSelector((state) => state.builder.selectedPaletteIndex) || 0;

  // Update all components' colors when palette changes
  useEffect(() => {
    console.log('PLAYGROUND: Color palette useEffect triggered with index:', currentPaletteIndex);
    const palette = COLOR_PALETTES[currentPaletteIndex];
    if (!pages || !palette) {
      console.log('PLAYGROUND: Early return - pages:', !!pages, 'palette:', !!palette);
      return;
    }
    console.log('PLAYGROUND: Applying palette:', palette.name, 'to', pages.length, 'pages');
    // Assign colors in order (wrap if more components than colors)
    const updatedPages = pages.map(page => ({
      ...page,
      components: page.components.map((component, idx) => {
        const primary = palette.colors[0]; // Always use first color for buttons
        
        // Assign specific background colors based on component name (same as initial load)
        let background = palette.colors[2]; // Default white
        let textColor = palette.textColors[2]; // Default text color for white background
        const componentName = component.component?.name;
        
        if (componentName === 'About' || componentName === 'Testimonials') {
          background = palette.colors[1]; // Light color for About & Testimonials
          textColor = palette.textColors[1]; // Text color for light background
        } else if (componentName === 'Projects') {
          background = palette.colors[2]; // White for Projects
          textColor = palette.textColors[2]; // Text color for white background
        }
        
        // Update text colors in style properties for all text elements
        const updatedComponent = { ...component };
        
        // Function to recursively update text colors in component data
        const updateTextColors = (obj: any, path: string = ''): any => {
          if (obj && typeof obj === 'object') {
            if (Array.isArray(obj)) {
              // Handle arrays
              return obj.map((item, index) => updateTextColors(item, `${path}[${index}]`));
            } else {
              // Handle objects
              const newObj = { ...obj };
              Object.keys(newObj).forEach(key => {
                const currentPath = path ? `${path}.${key}` : key;
                const value = newObj[key];
                
                if (value && typeof value === 'object') {
                  // Check if this is a style object
                  if (key === 'style') {
                    // Determine appropriate text color
                    let appropriateTextColor = textColor;
                    if (componentName === 'Hero') {
                      // Hero has overlay, keep white text for visibility
                      appropriateTextColor = '#ffffff';
                    }
                    
                    // Create new style object with updated colors
                    const newStyle = { ...value };
                    
                    // Update existing color or set default color for text elements
                    if (newStyle.color) {
                      // Update existing color
                      newStyle.color = appropriateTextColor;
                    } else {
                      // Check if this is a text element by looking at the path
                      const isTextElement = currentPath.includes('title') || 
                                          currentPath.includes('description') || 
                                          currentPath.includes('subtitle') ||
                                          currentPath.includes('sectionTitle') ||
                                          currentPath.includes('buttonText') ||
                                          currentPath.includes('category') ||
                                          currentPath.includes('price');
                      
                      if (isTextElement) {
                        // Set default color for text elements that don't have one
                        newStyle.color = appropriateTextColor;
                      }
                    }
                    
                    newObj[key] = newStyle;
                  } else {
                    // Recursively process nested objects
                    newObj[key] = updateTextColors(value, currentPath);
                  }
                }
              });
              return newObj;
            }
          }
          return obj;
        };
        
        // Update text colors in the component data
        const updatedData = updateTextColors(updatedComponent.data);
        
        const finalColors = {
          ...updatedData.extraStyles?.colors,
          primary,
          background,
          text: palette.text, // Use simple text color from palette
          buttonText: palette.buttonTextColor || palette.textColors[0], // Use specific button text color if available
          foreground: palette.text, // Use simple text from palette
          cardBackground: palette.isDark ? '#374151' : '#ffffff', // Dynamic card background
          cardText: palette.text // Use theme text color for cards
        };
        
        console.log(`PLAYGROUND: Component ${idx} (${componentName}) final colors:`, finalColors);
        
        return {
          ...updatedComponent,
          data: {
            ...updatedData,
            extraStyles: {
              ...updatedData.extraStyles,
              colors: {
                ...finalColors,
                footerText: palette.text
              }
            }
          }
        };
      })
    }));
    console.log('PLAYGROUND: Dispatching updated pages with new colors');
    dispatch(setPages(updatedPages));
    console.log('PLAYGROUND: Color update complete');
  }, [currentPaletteIndex])

  // Auto-select color palette based on template when project loads (only on initial load)
  const [hasAutoSelectedPalette, setHasAutoSelectedPalette] = useState(false);
  
  useEffect(() => {
    if (project && project.template_id && !hasAutoSelectedPalette) {
      const defaultPaletteIndex = getDefaultPaletteIndex(project.template_id);
      console.log('PLAYGROUND: Auto-selecting default palette for template:', project.template_id, 'index:', defaultPaletteIndex);
      dispatch(setSelectedPaletteIndex(defaultPaletteIndex));
      setHasAutoSelectedPalette(true);
    }
  }, [project?.template_id, hasAutoSelectedPalette, dispatch])

  return (
    <>
      <div
        ref={shadowHostRef}
        className="m-0 block h-full w-full overflow-auto p-0"
      />
      <EditElementModal open={modalOpen} onClose={handleModalClose} />
      
      {/* Inline Edit Toolbar */}
      <InlineEditToolbar
        isVisible={editMode && inlineToolbarVisible}
        position={toolbarPosition}
        elementData={toolbarElementData}
        onClose={handleInlineToolbarClose}
      />
      
      {/* Icon Picker Modal */}
      <IconPicker
        isOpen={iconPicker.isOpen && editMode}
        onClose={() => dispatch(setIconPicker({ isOpen: false }))}
        onSelectIcon={(iconClass, iconType, iconLibrary) => {
          // Handle icon selection - update the component data
          if (iconPicker.componentIndex !== null && iconPicker.iconPath && pages && currentPage !== null) {
            const updatedPages = JSON.parse(JSON.stringify(pages)) // Deep clone to avoid mutations
            const component = updatedPages[currentPage].components[iconPicker.componentIndex]
            
            // Navigate to the icon path and update the value
            const pathParts = iconPicker.iconPath.split('.')
            let target = component.data
            
            // Navigate to the parent object
            for (let i = 0; i < pathParts.length - 1; i++) {
              if (pathParts[i].includes('[') && pathParts[i].includes(']')) {
                // Handle array notation like "features[0]"
                const [arrayName, indexStr] = pathParts[i].split('[')
                const index = parseInt(indexStr.replace(']', ''))
                target = target[arrayName][index]
              } else {
                target = target[pathParts[i]]
              }
            }
            
            // Update the final property
            const finalProp = pathParts[pathParts.length - 1]
            if (target[finalProp] !== undefined) {
              // If the path ends with .value, update the value directly
              if (finalProp === 'value') {
                // Get the parent object (icon object)
                const parentPath = pathParts.slice(0, -1)
                let parentTarget = component.data
                for (let i = 0; i < parentPath.length; i++) {
                  if (parentPath[i].includes('[') && parentPath[i].includes(']')) {
                    const [arrayName, indexStr] = parentPath[i].split('[')
                    const index = parseInt(indexStr.replace(']', ''))
                    parentTarget = parentTarget[arrayName][index]
                  } else {
                    parentTarget = parentTarget[pathParts[i]]
                  }
                }
                
                // Update the icon properties directly (now safe with deep clone)
                parentTarget.value = iconClass
                parentTarget.type = iconType
                parentTarget.library = iconLibrary
              } else {
                // Otherwise update the object structure
                target[finalProp] = {
                  ...target[finalProp],
                  value: iconClass,
                  type: iconType,
                  library: iconLibrary
                }
              }
            }
            
            dispatch(setPages(updatedPages))
          }
          dispatch(setIconPicker({ isOpen: false }))
        }}
        currentIcon={iconPicker.iconPath ? (() => {
          // Get current icon value for highlighting in picker
          if (iconPicker.componentIndex !== null && iconPicker.iconPath && pages && currentPage !== null) {
            const component = pages[currentPage].components[iconPicker.componentIndex]
            const pathParts = iconPicker.iconPath.split('.')
            let target = component.data
            
            for (let i = 0; i < pathParts.length - 1; i++) {
              if (pathParts[i].includes('[') && pathParts[i].includes(']')) {
                const [arrayName, indexStr] = pathParts[i].split('[')
                const index = parseInt(indexStr.replace(']', ''))
                target = target[arrayName][index]
              } else {
                target = target[pathParts[i]]
              }
            }
            
            // Update the final property
            const finalProp = pathParts[pathParts.length - 1]
            return target[finalProp]?.value || ''
          }
          return ''
        })() : ''}
      />
    </>
  )
}


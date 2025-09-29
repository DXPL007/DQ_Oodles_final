import React, { useState, useEffect, useRef } from 'react'
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, Palette, Type, Link, Settings, X, Plus, Minus, MousePointer, Trash2 } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { setPages, updateSharedComponent, setCurrentElement, setActionSetup } from '@/redux/slices/builder.slice'

interface InlineEditToolbarProps {
  isVisible: boolean
  position: { x: number; y: number }
  elementData: {
    componentIndex: number | null
    textPath: string | null
    stylePath: string | null
    elementRect?: DOMRect
    hasButtonAction?: boolean
  }
  onClose: () => void
}

function getValueByPath(obj: any, path: string) {
  return path
    .replace(/\[(\w+)\]/g, '.$1')
    .split('.')
    .reduce((o, k) => (o || {})[k], obj)
}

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

// Helper function to update component data (shared or regular)
function updateComponentData(
  dispatch: any, 
  pages: any[], 
  currentPage: number, 
  componentIndex: number, 
  updateFn: (component: any) => void,
  textPath?: string,
  newValue?: string
) {
  if (!pages[currentPage] || !pages[currentPage].components[componentIndex]) return
  
  const component = pages[currentPage].components[componentIndex]
  const componentName = component.component?.name
  
  // Check if this is a shared component (navbar or footer)
  const isSharedComponent = componentName === 'Navbar' || componentName === 'navbar_section' || 
                          componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section'
  
  if (isSharedComponent) {
    console.log(`TOOLBAR: Updating shared component ${componentName} (ID: ${component.component_id})`)
    console.log(`TOOLBAR: Text path: ${textPath}, New value: ${newValue}`)
    
    // Create updated data for shared component
    const updatedComponent = JSON.parse(JSON.stringify(component))
    
    // Special handling for navItems and footer quickLinks to preserve action data
    if (textPath && textPath.includes('navItems[') && textPath.includes('].value') && newValue !== undefined) {
      const navItemMatch = textPath.match(/navItems\[(\d+)\]\.value/)
      if (navItemMatch) {
        const navItemIndex = parseInt(navItemMatch[1])
        console.log(`TOOLBAR: NavItem index: ${navItemIndex}`)
        
        if (updatedComponent.data.navItems && updatedComponent.data.navItems[navItemIndex]) {
          console.log(`TOOLBAR: Original navItem[${navItemIndex}]:`, updatedComponent.data.navItems[navItemIndex])
          
          // Preserve the entire navItem object, only update the value
          const existingNavItem = updatedComponent.data.navItems[navItemIndex]
          updatedComponent.data.navItems[navItemIndex] = {
            ...existingNavItem,  // Preserve action, href, style, etc.
            value: newValue      // Only update the text value
          }
          console.log(`TOOLBAR: Updated navItem[${navItemIndex}]:`, updatedComponent.data.navItems[navItemIndex])
          console.log(`TOOLBAR: Action preserved:`, updatedComponent.data.navItems[navItemIndex].action ? 'YES' : 'NO')
        }
      }
    } else if (textPath && textPath.includes('quickLinks[') && textPath.includes('].value') && newValue !== undefined) {
      const quickLinkMatch = textPath.match(/quickLinks\[(\d+)\]\.value/)
      if (quickLinkMatch) {
        const quickLinkIndex = parseInt(quickLinkMatch[1])
        console.log(`TOOLBAR: QuickLink index: ${quickLinkIndex}`)
        
        if (updatedComponent.data.quickLinks && updatedComponent.data.quickLinks[quickLinkIndex]) {
          console.log(`TOOLBAR: Original quickLink[${quickLinkIndex}]:`, updatedComponent.data.quickLinks[quickLinkIndex])
          
          // Preserve the entire quickLink object, only update the value
          const existingQuickLink = updatedComponent.data.quickLinks[quickLinkIndex]
          updatedComponent.data.quickLinks[quickLinkIndex] = {
            ...existingQuickLink,  // Preserve action, href, style, etc.
            value: newValue         // Only update the text value
          }
          console.log(`TOOLBAR: Updated quickLink[${quickLinkIndex}]:`, updatedComponent.data.quickLinks[quickLinkIndex])
          console.log(`TOOLBAR: Action preserved:`, updatedComponent.data.quickLinks[quickLinkIndex].action ? 'YES' : 'NO')
        }
      }
    } else {
      // For non-navItem/quickLink updates, use the original updateFn
      updateFn(updatedComponent)
    }
    
    console.log(`TOOLBAR: Final data being sent to Redux:`, updatedComponent.data)
    
    // Use shared component update action
    dispatch(updateSharedComponent({
      componentId: component.component_id,
      componentName: componentName,
      data: updatedComponent.data,
      properties: updatedComponent.properties,
      ai_instructions: updatedComponent.ai_instructions
    }))
  } else {
    // Regular component update (non-shared)
    const updatedPages = JSON.parse(JSON.stringify(pages))
    const updatedComponent = updatedPages[currentPage].components[componentIndex]
    updateFn(updatedComponent)
    dispatch(setPages(updatedPages))
  }
}

const InlineEditToolbar: React.FC<InlineEditToolbarProps> = ({
  isVisible,
  position,
  elementData,
  onClose
}) => {
  const dispatch = useAppDispatch()
  const { pages, currentPage } = useAppSelector((s) => s.builder)
  const [style, setStyle] = useState<any>({})
  const toolbarRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isElementHovered, setIsElementHovered] = useState(false)
  const [isElementFocused, setIsElementFocused] = useState(false)
  const [isActivelyEditing, setIsActivelyEditing] = useState(false)
  const autoHideTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const editingTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const colorInputRef = useRef<HTMLInputElement>(null)
  const [fixedPosition, setFixedPosition] = useState({ x: 0, y: 0 })

  // Get current values when toolbar opens
  useEffect(() => {
    if (isVisible && elementData.componentIndex !== null && pages && currentPage !== null) {
      const component = pages[currentPage].components[elementData.componentIndex]
      
      if (elementData.stylePath) {
        let currentStyle = getValueByPath(component.data, elementData.stylePath)
        
        // FIX: If style path doesn't exist, create it to enable styling
        if (!currentStyle) {
          // Create the style path in component data (use regular setPages for style initialization)
          const updatedPages = JSON.parse(JSON.stringify(pages))
          const targetComponent = updatedPages[currentPage].components[elementData.componentIndex]
          setValueByPath(targetComponent.data, elementData.stylePath!, {})
          dispatch(setPages(updatedPages))
          currentStyle = {}
        }
        
        setStyle(currentStyle || {})
      }
    }
  }, [isVisible, elementData, pages, currentPage])

  // Calculate and set fixed position when toolbar becomes visible
  useEffect(() => {
    if (isVisible && elementData.elementRect) {
      const toolbarWidth = 400
      const toolbarHeight = 60
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight

      let adjustedX = position.x
      let adjustedY = position.y - toolbarHeight // Position above element with almost no spacing

      // Adjust horizontal position if toolbar would go off-screen
      if (adjustedX + toolbarWidth > viewportWidth) {
        adjustedX = viewportWidth - toolbarWidth - 10
      }
      if (adjustedX < 10) {
        adjustedX = 10
      }

      // Adjust vertical position if toolbar would go off-screen
      if (adjustedY < 10) {
        adjustedY = position.y + (elementData.elementRect?.height || 0) + 1 // Position below element with almost no spacing
      }

      setFixedPosition({ x: adjustedX, y: adjustedY })
    }
  }, [isVisible, position, elementData.elementRect])

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    if (isVisible) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isVisible, onClose])

  // Handle scroll to close toolbar immediately
  useEffect(() => {
    const handleScroll = (event: Event) => {
      // Immediately close toolbar on any scroll
      event.stopPropagation()
      console.log('Scroll detected - immediately closing toolbar')
      onClose()
    }

    const handleWheel = (event: WheelEvent) => {
      // Also handle wheel events for immediate response
      console.log('Wheel event detected - immediately closing toolbar')
      onClose()
    }

    const handleTouchMove = (event: TouchEvent) => {
      // Handle touch scrolling on mobile
      console.log('Touch scroll detected - immediately closing toolbar')
      onClose()
    }

    if (isVisible) {
      // Listen for multiple scroll-related events for immediate response
      window.addEventListener('scroll', handleScroll, { capture: true, passive: true })
      window.addEventListener('wheel', handleWheel, { capture: true, passive: true })
      window.addEventListener('touchmove', handleTouchMove, { capture: true, passive: true })
      document.addEventListener('scroll', handleScroll, { capture: true, passive: true })
      
      return () => {
        window.removeEventListener('scroll', handleScroll, { capture: true })
        window.removeEventListener('wheel', handleWheel, { capture: true })
        window.removeEventListener('touchmove', handleTouchMove, { capture: true })
        document.removeEventListener('scroll', handleScroll, { capture: true })
      }
    }
  }, [isVisible, onClose])

  // Auto-hide functionality - completely disabled while editing
  useEffect(() => {
    // Always clear any existing timeout first
    if (autoHideTimeoutRef.current) {
      clearTimeout(autoHideTimeoutRef.current)
      autoHideTimeoutRef.current = null
    }

    // NEVER auto-hide if actively editing - this is the key fix
    if (isActivelyEditing) {
      console.log('ACTIVELY EDITING - auto-hide completely disabled')
      return
    }

    // Only start timer if visible AND none of the conditions are met
    if (isVisible && !isHovered && !isElementHovered && !isElementFocused) {
      console.log('Starting auto-hide timer - no interaction detected')
      autoHideTimeoutRef.current = setTimeout(() => {
        // Double-check we're not editing before closing
        if (!isActivelyEditing) {
          console.log('Auto-hide timer triggered - closing toolbar')
          onClose()
        } else {
          console.log('Auto-hide cancelled - user is editing')
        }
      }, 50000) // 5 seconds
    } else {
      console.log('Keeping toolbar visible:', { isVisible, isHovered, isElementHovered, isElementFocused, isActivelyEditing })
    }

    // Cleanup on unmount
    return () => {
      if (autoHideTimeoutRef.current) {
        clearTimeout(autoHideTimeoutRef.current)
        autoHideTimeoutRef.current = null
      }
    }
  }, [isVisible, isHovered, isElementHovered, isElementFocused, isActivelyEditing, onClose])

  // Set up hover and focus detection for the editable element
  useEffect(() => {
    if (!isVisible || elementData.componentIndex === null) return

    // Find the shadow DOM more reliably
    const findEditableElement = () => {
      // Try multiple ways to find the shadow root
      const shadowHosts = document.querySelectorAll('div[ref], [data-component-index]')
      
      for (const host of shadowHosts) {
        const shadowRoot = (host as any).shadowRoot
        if (shadowRoot) {
          // Look for contenteditable elements in this shadow root
          const editableElements = shadowRoot.querySelectorAll('[contenteditable="true"]')
          
          for (const element of editableElements) {
            const componentElement = element.closest(`[data-component-index="${elementData.componentIndex}"]`)
            if (componentElement) {
              return element as HTMLElement
            }
          }
        }
      }
      return null
    }

    const editableElement = findEditableElement()
    console.log('Found editable element:', editableElement)
    
    if (editableElement) {
      // Handle text changes for navItems
      let originalText = editableElement.textContent || ''
      
      const handleTextChange = () => {
        const newText = editableElement.textContent || ''
        console.log(`TOOLBAR: handleTextChange called - originalText: "${originalText}", newText: "${newText}"`)
        console.log(`TOOLBAR: elementData:`, elementData)
        
        // Only update if text actually changed
        if (newText !== originalText && elementData.textPath && elementData.componentIndex !== null) {
          console.log(`TOOLBAR: Text actually changed, updating component`)
          updateComponentData(
            dispatch, 
            pages, 
            currentPage, 
            elementData.componentIndex, 
            (component) => {
              // This will be handled by the navItem preservation logic
            },
            elementData.textPath,
            newText
          )
          originalText = newText // Update the original text
        } else {
          console.log(`TOOLBAR: Text not changed or missing data, skipping update`)
        }
      }
      
      const handleElementMouseEnter = () => {
        console.log('Element mouse enter - keeping toolbar visible')
        setIsElementHovered(true)
      }
      const handleElementMouseLeave = () => {
        console.log('Element mouse leave')
        setIsElementHovered(false)
      }
      const handleElementFocus = () => {
        console.log('Element focused - keeping toolbar visible')
        setIsElementFocused(true)
      }
      const handleElementBlur = () => {
        console.log('Element blurred')
        // Delay the blur to allow for toolbar interaction
        setTimeout(() => {
          setIsElementFocused(false)
        }, 100)
      }
      
      // Additional event listeners for better editing detection
      const handleInput = () => {
        console.log('Text input detected - keeping toolbar visible')
        setIsElementFocused(true)
        setIsActivelyEditing(true)
        
        // Reset editing timeout - user is actively editing
        if (editingTimeoutRef.current) {
          clearTimeout(editingTimeoutRef.current)
        }
        editingTimeoutRef.current = setTimeout(() => {
          console.log('Editing timeout - no longer actively editing')
          setIsActivelyEditing(false)
        }, 3000) // 3 seconds after last input
      }
      
      const handleKeyDown = () => {
        console.log('Key press detected - keeping toolbar visible')
        setIsElementFocused(true)
        setIsActivelyEditing(true)
        
        // Reset editing timeout - user is actively editing
        if (editingTimeoutRef.current) {
          clearTimeout(editingTimeoutRef.current)
        }
        editingTimeoutRef.current = setTimeout(() => {
          console.log('Editing timeout - no longer actively editing')
          setIsActivelyEditing(false)
        }, 3000) // 3 seconds after last keypress
      }
      
      // Continuous focus checking while toolbar is visible
      const focusCheckInterval = setInterval(() => {
        if (editableElement === document.activeElement || 
            editableElement.matches(':focus') ||
            editableElement.getAttribute('contenteditable') === 'true') {
          setIsElementFocused(true)
        }
      }, 500) // Check every 500ms
      
      editableElement.addEventListener('mouseenter', handleElementMouseEnter)
      editableElement.addEventListener('mouseleave', handleElementMouseLeave)
      editableElement.addEventListener('focus', handleElementFocus)
      editableElement.addEventListener('blur', handleElementBlur)
      editableElement.addEventListener('blur', handleTextChange)  // Capture text changes on blur
      editableElement.addEventListener('input', handleTextChange) // Capture text changes on input
      editableElement.addEventListener('input', handleInput)
      editableElement.addEventListener('keydown', handleKeyDown)
      
      // Check if element is already focused when toolbar appears
      if (editableElement === document.activeElement || editableElement.matches(':focus')) {
        console.log('Element already focused when toolbar opened')
        setIsElementFocused(true)
      }
      
      return () => {
        clearInterval(focusCheckInterval)
        if (editingTimeoutRef.current) {
          clearTimeout(editingTimeoutRef.current)
        }
        editableElement.removeEventListener('mouseenter', handleElementMouseEnter)
        editableElement.removeEventListener('mouseleave', handleElementMouseLeave)
        editableElement.removeEventListener('focus', handleElementFocus)
        editableElement.removeEventListener('blur', handleElementBlur)
        editableElement.removeEventListener('blur', handleTextChange)
        editableElement.removeEventListener('input', handleTextChange)
        editableElement.removeEventListener('input', handleInput)
        editableElement.removeEventListener('keydown', handleKeyDown)
      }
    } else {
      console.warn('Could not find editable element for component:', elementData.componentIndex)
    }
  }, [isVisible, elementData.componentIndex, elementData.textPath])

  // Handle mouse enter/leave for hover detection
  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
  }

  // Get current font size from style
  const getCurrentFontSize = () => {
    const fontSize = style.fontSize
    if (typeof fontSize === 'string') {
      return parseInt(fontSize.replace(/[^\d]/g, '')) || 16
    }
    return fontSize || 16
  }

  const updateStyle = (styleProperty: string, value: any) => {
    if (elementData.componentIndex !== null && elementData.stylePath && pages && currentPage !== null) {
      const component = pages[currentPage].components[elementData.componentIndex]
      const componentName = component.component?.name
      
      // Check if this is a shared component (navbar or footer)
      const isSharedComponent = componentName === 'Navbar' || componentName === 'navbar_section' || 
                              componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section'
      
      const currentStyle = getValueByPath(component.data, elementData.stylePath) || {}
      const newStyle = { ...currentStyle, [styleProperty]: value }
      
      if (isSharedComponent) {
        console.log(`TOOLBAR: Updating shared component ${componentName} style (ID: ${component.component_id})`)
        console.log(`TOOLBAR: Style path: ${elementData.stylePath}, Property: ${styleProperty}, Value: ${value}`)
        
        // Create updated data for shared component
        const updatedComponent = JSON.parse(JSON.stringify(component))
        setValueByPath(updatedComponent.data, elementData.stylePath, newStyle)
        
        // Use shared component update action
        dispatch(updateSharedComponent({
          componentId: component.component_id,
          componentName: componentName,
          data: updatedComponent.data,
          properties: updatedComponent.properties,
          ai_instructions: updatedComponent.ai_instructions
        }))
      } else {
        // Regular component update (non-shared)
        const updatedPages = JSON.parse(JSON.stringify(pages))
        const updatedComponent = updatedPages[currentPage].components[elementData.componentIndex]
        setValueByPath(updatedComponent.data, elementData.stylePath, newStyle)
        dispatch(setPages(updatedPages))
      }
      
      setStyle(newStyle)
    }
  }

  const handleTextAlign = (alignment: string) => {
    updateStyle('textAlign', alignment)
  }

  const handleFontWeight = (weight: string) => {
    updateStyle('fontWeight', weight)
  }

  const handleFontStyle = (fontStyle: string) => {
    updateStyle('fontStyle', fontStyle)
  }

  const handleTextDecoration = (decoration: string) => {
    const currentDecoration = style.textDecoration
    const newDecoration = currentDecoration === decoration ? 'none' : decoration
    updateStyle('textDecoration', newDecoration)
  }

  const handleFontSizeChange = (increment: boolean) => {
    const currentSize = getCurrentFontSize()
    const newSize = increment ? currentSize + 2 : Math.max(8, currentSize - 2)
    updateStyle('fontSize', `${newSize}px`)
  }

  const handleColorChange = (color: string) => {
    updateStyle('color', color)
  }

  const openColorPicker = () => {
    if (colorInputRef.current) {
      colorInputRef.current.click()
    }
  }

  const getCurrentColor = () => {
    return style.color || '#000000'
  }

  const handleButtonActionSetup = () => {
    if (elementData.componentIndex !== null && elementData.textPath) {
      // Determine the action path based on the text path
      let actionPath = ''
      
      if (elementData.textPath.includes('buttonAction')) {
        actionPath = 'buttonAction'
      } else if (elementData.textPath.includes('ctaButton')) {
        actionPath = 'ctaButton.action'
      } else if (elementData.textPath.includes('ctaButtons')) {
        // Extract index for ctaButtons array
        const match = elementData.textPath.match(/ctaButtons\[(\d+)\]/)
        if (match) {
          actionPath = `ctaButtons[${match[1]}].action`
        }
      } else if (elementData.textPath.includes('navItems')) {
        // Extract index for navItems array
        const match = elementData.textPath.match(/navItems\[(\d+)\]/)
        if (match) {
          actionPath = `navItems[${match[1]}].action`
        }
      } else if (elementData.textPath.includes('quickLinks')) {
        // Extract index for quickLinks array
        const match = elementData.textPath.match(/quickLinks\[(\d+)\]/)
        if (match) {
          actionPath = `quickLinks[${match[1]}].action`
        }
      } else if (elementData.textPath.includes('socialLinks')) {
        // Extract index for socialLinks array
        const match = elementData.textPath.match(/socialLinks\[(\d+)\]/)
        if (match) {
          actionPath = `socialLinks[${match[1]}].action`
        }
      } else if (elementData.textPath.includes('primaryButton')) {
        actionPath = 'primaryButton.action'
      } else if (elementData.textPath.includes('secondaryButton')) {
        actionPath = 'secondaryButton.action'
      } else if (elementData.textPath.includes('discoverButton')) {
        actionPath = 'discoverButton.action'
      } else if (elementData.textPath.includes('seeAllButton')) {
        actionPath = 'seeAllButton.action'
      } else if (elementData.textPath.includes('contactButton')) {
        actionPath = 'contactButton.action'
      } else if (elementData.textPath.includes('moreAboutButton')) {
        actionPath = 'moreAboutButton.action'
      } else if (elementData.textPath.includes('allTestimonialButton')) {
        actionPath = 'allTestimonialButton.action'
      } else if (elementData.textPath.includes('readMoreText')) {
        // Extract index for services readMore buttons
        const match = elementData.textPath.match(/services\[(\d+)\]/)
        if (match) {
          actionPath = `services[${match[1]}].readMoreText.action`
        }
      }
      
      dispatch(setActionSetup({
        isOpen: true,
        componentIndex: elementData.componentIndex,
        elementPath: actionPath
      }))
      
      // Immediately close the toolbar when action setup is opened
      onClose()
    }
  }

  const handleDeleteNavItem = () => {
    if (elementData.componentIndex === null || currentPage === null) return
    
    const component = pages[currentPage].components[elementData.componentIndex]
    const componentName = component.component?.name
    
    // Check if this is a shared component (navbar or footer)
    const isSharedComponent = componentName === 'Navbar' || componentName === 'navbar_section' || 
                            componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section'

    if (elementData.textPath && elementData.textPath.includes('navItems')) {
      const match = elementData.textPath.match(/navItems\[(\d+)\]/)
      if (match && component.data?.navItems) {
        const index = parseInt(match[1], 10)
        
        if (isSharedComponent) {
          console.log(`TOOLBAR: Deleting navItem from shared component ${componentName} (ID: ${component.component_id})`)
          
          // Create updated data for shared component
          const updatedComponent = JSON.parse(JSON.stringify(component))
          updatedComponent.data.navItems.splice(index, 1)
          
          // Use shared component update action
          dispatch(updateSharedComponent({
            componentId: component.component_id,
            componentName: componentName,
            data: updatedComponent.data,
            properties: updatedComponent.properties,
            ai_instructions: updatedComponent.ai_instructions
          }))
        } else {
          // Regular component update (non-shared)
          const updatedPages = JSON.parse(JSON.stringify(pages))
          const targetComponent = updatedPages[currentPage].components[elementData.componentIndex]
          targetComponent.data.navItems.splice(index, 1)
          dispatch(setPages(updatedPages))
        }
        
        onClose()
      }
    }
  }

  const handleDeleteQuickLink = () => {
    if (elementData.componentIndex === null || currentPage === null) return
    
    const component = pages[currentPage].components[elementData.componentIndex]
    const componentName = component.component?.name
    
    // Check if this is a shared component (navbar or footer)
    const isSharedComponent = componentName === 'Navbar' || componentName === 'navbar_section' || 
                            componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section'

    if (elementData.textPath && elementData.textPath.includes('quickLinks')) {
      const match = elementData.textPath.match(/quickLinks\[(\d+)\]/)
      if (match && component.data?.quickLinks) {
        const index = parseInt(match[1], 10)
        
        if (isSharedComponent) {
          console.log(`TOOLBAR: Deleting quickLink from shared component ${componentName} (ID: ${component.component_id})`)
          
          // Create updated data for shared component
          const updatedComponent = JSON.parse(JSON.stringify(component))
          updatedComponent.data.quickLinks.splice(index, 1)
          
          // Use shared component update action
          dispatch(updateSharedComponent({
            componentId: component.component_id,
            componentName: componentName,
            data: updatedComponent.data,
            properties: updatedComponent.properties,
            ai_instructions: updatedComponent.ai_instructions
          }))
        } else {
          // Regular component update (non-shared)
          const updatedPages = JSON.parse(JSON.stringify(pages))
          const targetComponent = updatedPages[currentPage].components[elementData.componentIndex]
          targetComponent.data.quickLinks.splice(index, 1)
          dispatch(setPages(updatedPages))
        }
        
        onClose()
      }
    }
  }

  const handleDeleteSocialLink = () => {
    if (elementData.componentIndex === null || currentPage === null) return
    
    const component = pages[currentPage].components[elementData.componentIndex]
    const componentName = component.component?.name
    
    // Check if this is a shared component (navbar or footer)
    const isSharedComponent = componentName === 'Navbar' || componentName === 'navbar_section' || 
                            componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section'

    if (elementData.textPath && elementData.textPath.includes('socialLinks')) {
      const match = elementData.textPath.match(/socialLinks\[(\d+)\]/)
      if (match && component.data?.socialLinks) {
        const index = parseInt(match[1], 10)
        
        if (isSharedComponent) {
          console.log(`TOOLBAR: Deleting socialLink from shared component ${componentName} (ID: ${component.component_id})`)
          
          // Create updated data for shared component
          const updatedComponent = JSON.parse(JSON.stringify(component))
          updatedComponent.data.socialLinks.splice(index, 1)
          
          // Use shared component update action
          dispatch(updateSharedComponent({
            componentId: component.component_id,
            componentName: componentName,
            data: updatedComponent.data,
            properties: updatedComponent.properties,
            ai_instructions: updatedComponent.ai_instructions
          }))
        } else {
          // Regular component update (non-shared)
          const updatedPages = JSON.parse(JSON.stringify(pages))
          const targetComponent = updatedPages[currentPage].components[elementData.componentIndex]
          targetComponent.data.socialLinks.splice(index, 1)
          dispatch(setPages(updatedPages))
        }
        
        onClose()
      }
    }
  }

  // Check if this is a nav item, quick link, or social link for showing delete button
  const isNavItem = elementData.textPath?.includes('navItems')
  const isQuickLink = elementData.textPath?.includes('quickLinks')
  const isSocialLink = elementData.textPath?.includes('socialLinks')
  const isDeletableItem = isNavItem || isQuickLink || isSocialLink

  if (!isVisible) return null

  return (
    <div
      ref={toolbarRef}
      className="fixed z-[9999] bg-white shadow-lg border border-gray-200 rounded-lg p-2 flex items-center gap-2 transition-opacity duration-200"
      style={{
        left: fixedPosition.x,
        top: fixedPosition.y,
        minWidth: 400,
        opacity: isVisible ? 1 : 0
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Style controls */}
      {elementData.stylePath && (
        <div className="flex items-center gap-1">
          {/* Font Size Controls */}
          <div className="flex items-center gap-1 mr-2">
            <button
              onClick={() => handleFontSizeChange(false)}
              className="p-1.5 rounded hover:bg-gray-100 text-gray-600"
              title="Decrease Font Size"
            >
              <Minus size={16} />
            </button>
            <span className="text-xs text-gray-500 min-w-[2rem] text-center">
              {getCurrentFontSize()}px
            </span>
            <button
              onClick={() => handleFontSizeChange(true)}
              className="p-1.5 rounded hover:bg-gray-100 text-gray-600"
              title="Increase Font Size"
            >
              <Plus size={16} />
            </button>
          </div>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {/* Color Picker */}
          <div className="relative">
            <button
              onClick={openColorPicker}
              className="p-1.5 rounded hover:bg-gray-100 text-gray-600 relative"
              title="Text Color"
            >
              <Palette size={16} />
              <div 
                className="absolute bottom-0 right-0 w-3 h-3 rounded-full border border-white"
                style={{ backgroundColor: getCurrentColor() }}
              />
            </button>
            
            {/* Hidden color input that opens the native color wheel */}
            <input
              ref={colorInputRef}
              type="color"
              value={getCurrentColor()}
              onChange={(e) => handleColorChange(e.target.value)}
              className="absolute opacity-0 pointer-events-none"
              tabIndex={-1}
            />
          </div>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {/* Button Action Setup (only show if element has button actions) */}
          {elementData.hasButtonAction && (
            <>
              <button
                onClick={handleButtonActionSetup}
                className="p-1.5 rounded hover:bg-gray-100 text-gray-600"
                title="Setup Button Action"
              >
                <Link size={16} />
              </button>
              <div className="w-px h-6 bg-gray-300 mx-1" />
            </>
          )}

          {/* Bold */}
          <button
            onClick={() => handleFontWeight(style.fontWeight === 'bold' ? 'normal' : 'bold')}
            className={`p-1.5 rounded hover:bg-gray-100 ${
              style.fontWeight === 'bold' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
            }`}
            title="Bold"
          >
            <Bold size={16} />
          </button>

          {/* Italic */}
          <button
            onClick={() => handleFontStyle(style.fontStyle === 'italic' ? 'normal' : 'italic')}
            className={`p-1.5 rounded hover:bg-gray-100 ${
              style.fontStyle === 'italic' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
            }`}
            title="Italic"
          >
            <Italic size={16} />
          </button>

          {/* Underline */}
          <button
            onClick={() => handleTextDecoration('underline')}
            className={`p-1.5 rounded hover:bg-gray-100 ${
              style.textDecoration === 'underline' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
            }`}
            title="Underline"
          >
            <Underline size={16} />
          </button>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {/* Text alignment */}
          <button
            onClick={() => handleTextAlign('left')}
            className={`p-1.5 rounded hover:bg-gray-100 ${
              style.textAlign === 'left' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
            }`}
            title="Align Left"
          >
            <AlignLeft size={16} />
          </button>

          <button
            onClick={() => handleTextAlign('center')}
            className={`p-1.5 rounded hover:bg-gray-100 ${
              style.textAlign === 'center' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
            }`}
            title="Align Center"
          >
            <AlignCenter size={16} />
          </button>

          <button
            onClick={() => handleTextAlign('right')}
            className={`p-1.5 rounded hover:bg-gray-100 ${
              style.textAlign === 'right' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
            }`}
            title="Align Right"
          >
            <AlignRight size={16} />
          </button>
        </div>
      )}

      {/* Delete button for nav items, quick links, and social links */}
      {isDeletableItem && (
        <>
          <div className="w-px h-6 bg-gray-300 mx-1" />
          <button
            onClick={
              isNavItem ? handleDeleteNavItem : 
              isQuickLink ? handleDeleteQuickLink : 
              isSocialLink ? handleDeleteSocialLink : 
              undefined
            }
            className="p-1.5 rounded hover:bg-red-100 text-red-600"
            title={
              isNavItem ? "Delete Navigation Item" : 
              isQuickLink ? "Delete Quick Link" : 
              isSocialLink ? "Delete Social Link" : 
              "Delete Item"
            }
          >
            <Trash2 size={16} />
          </button>
        </>
      )}

      {/* Close button */}
      <button
        onClick={onClose}
        className="p-1.5 rounded hover:bg-gray-100 text-gray-600 ml-2"
        title="Close"
      >
        <X size={16} />
      </button>
    </div>
  )
}

export default InlineEditToolbar
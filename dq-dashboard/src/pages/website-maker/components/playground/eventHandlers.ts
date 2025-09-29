/**
 * Sets up event delegation for editable elements in the shadow DOM.
 * Adds mouseover, mouseout, and click handlers for blue border and Redux state update.
 * Returns a cleanup function to remove listeners.
 */

// Function to execute button actions
function executeButtonAction(componentIndex: number, buttonElement: HTMLElement, shadowRoot: ShadowRoot | null, dispatch: any) {
  // First check if the button element has a data-action attribute
  const dataAction = buttonElement.getAttribute('data-action')
  if (dataAction) {
    try {
      const action = JSON.parse(dataAction)
      console.log('DEBUG: Found data-action attribute:', action)
      executeAction(action, shadowRoot || undefined, dispatch)
      return
    } catch (e) {
      console.warn('Failed to parse data-action attribute:', dataAction, e)
    }
  }
  
  // Get current state from stored builder state
  const builderState = (window as any).__BUILDER_STATE__
  
  console.log('DEBUG: Builder state:', builderState)
  console.log('DEBUG: Available window properties:', Object.keys(window as any).filter(k => k.includes('REDUX') || k.includes('BUILDER')))
  
  if (!builderState) {
    console.warn('Could not access builder state for action execution')
    return
  }
  
  const { pages, currentPage } = builderState
  console.log('DEBUG: Pages:', pages?.length, 'Current page:', currentPage)
  if (currentPage === null || !pages[currentPage]) {
    console.warn('No current page found for action execution')
    return
  }
  
  const components = pages[currentPage].components
  if (!components[componentIndex]) {
    console.warn('Component not found for action execution')
    return
  }
  
  const component = components[componentIndex]
  const componentData = component.data
  
  console.log('DEBUG: Component data for action execution:', componentData)
  console.log('DEBUG: Component name:', component.component?.name)
  
  // Check for different types of button actions
  let actionToExecute = null
  
  // Check for single button action (like Hero component)
  if (componentData.buttonAction) {
    actionToExecute = componentData.buttonAction
    console.log('DEBUG: Found buttonAction:', actionToExecute)
  }

  // Check for single ctaButton action (like Navbar component)
  if (!actionToExecute && componentData.ctaButton && componentData.ctaButton.action) {
    actionToExecute = componentData.ctaButton.action
    console.log('DEBUG: Found ctaButton action:', actionToExecute)
  }

  // Check for navItems actions (like Navbar component)
  if (!actionToExecute && componentData.navItems && Array.isArray(componentData.navItems)) {
    console.log('DEBUG: Checking navItems for actions:', componentData.navItems)
    const buttonText = buttonElement.textContent?.trim()
    const buttonIndex = Array.from(buttonElement.parentElement?.children || []).indexOf(buttonElement)
    
    console.log('DEBUG: NavItem button text:', buttonText, 'button index:', buttonIndex)
    
    // Try to match by button index first
    if (componentData.navItems[buttonIndex]?.action) {
      actionToExecute = componentData.navItems[buttonIndex].action
      console.log('DEBUG: Found navItems action by index:', actionToExecute)
    } else {
      // Fallback: find by text content
      const matchingNavItem = componentData.navItems.find((navItem: any) => 
        navItem.value?.trim() === buttonText
      )
      if (matchingNavItem?.action) {
        actionToExecute = matchingNavItem.action
        console.log('DEBUG: Found navItems action by text:', actionToExecute)
      }
    }
  }
  
  // Check for ctaButtons array actions (like Hero component)
  if (componentData.ctaButtons && Array.isArray(componentData.ctaButtons)) {
    // Find which button was clicked by checking button text or position
    const buttonText = buttonElement.textContent?.trim()
    const buttonIndex = Array.from(buttonElement.parentElement?.children || []).indexOf(buttonElement)
    
    // Try to match by button index first, then by text content
    if (componentData.ctaButtons[buttonIndex]?.action) {
      actionToExecute = componentData.ctaButtons[buttonIndex].action
      console.log('DEBUG: Found ctaButtons action by index:', actionToExecute)
    } else {
      // Fallback: find by text content
      const matchingButton = componentData.ctaButtons.find((btn: any) => 
        btn.value?.trim() === buttonText
      )
      if (matchingButton?.action) {
        actionToExecute = matchingButton.action
        console.log('DEBUG: Found ctaButtons action by text:', actionToExecute)
      }
    }
  }

  // Check for button array actions (like Hero2 component)
  if (!actionToExecute && componentData.buttons && Array.isArray(componentData.buttons)) {
    // Find which button was clicked by checking button text or position
    const buttonText = buttonElement.textContent?.trim()
    const buttonIndex = Array.from(buttonElement.parentElement?.children || []).indexOf(buttonElement)
    
    // Try to match by button index first, then by text content
    if (componentData.buttons[buttonIndex]?.action) {
      actionToExecute = componentData.buttons[buttonIndex].action
      console.log('DEBUG: Found button array action by index:', actionToExecute)
    } else {
      // Fallback: find by text content
      const matchingButton = componentData.buttons.find((btn: any) => 
        btn.text?.value?.trim() === buttonText
      )
      if (matchingButton?.action) {
        actionToExecute = matchingButton.action
        console.log('DEBUG: Found button array action by text:', actionToExecute)
      }
    }
  }

  // Check for social links actions (Footer component)
  if (!actionToExecute && componentData.socialLinks && Array.isArray(componentData.socialLinks)) {
    // Find which social link was clicked by checking data attributes
    const socialIndex = parseInt(buttonElement.getAttribute('data-social-index') || '', 10)
    const platform = buttonElement.getAttribute('data-platform')
    
    console.log('DEBUG: Social link platform:', platform, 'social index:', socialIndex)
    console.log('DEBUG: Button element classes:', buttonElement.className)
    console.log('DEBUG: Button element tag:', buttonElement.tagName)
    
    // Try to match by social index first
    if (!isNaN(socialIndex) && componentData.socialLinks[socialIndex]?.action) {
      actionToExecute = componentData.socialLinks[socialIndex].action
      console.log('DEBUG: Found social link action by index:', actionToExecute)
    } else if (platform) {
      // Fallback: find by platform
      const matchingSocialLink = componentData.socialLinks.find((link: any) => 
        link.platform === platform
      )
      if (matchingSocialLink?.action) {
        actionToExecute = matchingSocialLink.action
        console.log('DEBUG: Found social link action by platform:', actionToExecute)
      }
    }
  }

  // Check for quick links actions (Footer component)
  if (!actionToExecute && componentData.quickLinks && Array.isArray(componentData.quickLinks)) {
    // Find which quick link was clicked by checking button text or position
    const buttonText = buttonElement.textContent?.trim()
    const buttonIndex = Array.from(buttonElement.parentElement?.children || []).indexOf(buttonElement)
    
    console.log('DEBUG: Quick link button text:', buttonText, 'button index:', buttonIndex)
    console.log('DEBUG: Button element classes:', buttonElement.className)
    console.log('DEBUG: Button element tag:', buttonElement.tagName)
    
    // Try to match by button index first
    if (componentData.quickLinks[buttonIndex]?.action) {
      actionToExecute = componentData.quickLinks[buttonIndex].action
      console.log('DEBUG: Found quick link action by index:', actionToExecute)
    } else {
      // Fallback: find by text content
      const matchingQuickLink = componentData.quickLinks.find((link: any) => 
        link.value?.trim() === buttonText
      )
      if (matchingQuickLink?.action) {
        actionToExecute = matchingQuickLink.action
        console.log('DEBUG: Found quick link action by text:', actionToExecute)
      }
    }
  }
  
  // Execute the action if found
  if (actionToExecute) {
    console.log('DEBUG: Executing action:', actionToExecute)
    executeAction(actionToExecute, shadowRoot || undefined, dispatch)
  } else {
    console.log('DEBUG: No action found for this button')
  }
}

export function setupEditableElementEventDelegation(shadowHostRef: React.RefObject<HTMLDivElement | null>, dispatch: any, builderState?: any) {
  const editMode = builderState?.editMode ?? true  // Default to true for backward compatibility
  const shadowRoot = shadowHostRef.current?.shadowRoot
  if (!shadowRoot) return undefined
  
  // Store state and dispatch globally for action execution
  if (typeof window !== 'undefined') {
    (window as any).__REDUX_DISPATCH__ = dispatch
    if (builderState) {
      (window as any).__BUILDER_STATE__ = builderState
      console.log('DEBUG: Stored builder state:', builderState)
    }
  }

  // Add CSS for blue border
  const style = document.createElement('style')
  style.textContent = `
    .dq-editable-hover {
      outline: 2px solid #2563eb !important;
      outline-offset: 2px !important;
      cursor: pointer;
    }
  `
  shadowRoot.appendChild(style)

  // Mouse over: add blue border if data-element-type exists (only in edit mode)
  const handleMouseOver = (e: Event) => {
    if (!editMode) return
    const target = e.target as HTMLElement
    if (target?.hasAttribute('data-element-type')) {
      target.classList.add('dq-editable-hover')
    }
  }
  
  // Mouse out: remove blue border (only in edit mode)
  const handleMouseOut = (e: Event) => {
    if (!editMode) return
    const target = e.target as HTMLElement
    if (target?.hasAttribute('data-element-type')) {
      target.classList.remove('dq-editable-hover')
    }
  }
  
  // Click: handle actions in both modes, editing only in edit mode
  const handleClick = (e: Event) => {
    const target = e.target as HTMLElement
    console.log('DEBUG: Click detected on:', target)
    console.log('DEBUG: Target tagName:', target.tagName)
    console.log('DEBUG: Target has data-element-type:', target?.hasAttribute('data-element-type'))
    console.log('DEBUG: Target closest data-component:', target.closest('[data-component]'))
    
    // FIRST: Check if clicked element is a Font Awesome icon or contains one
    const isIconElement = target.tagName === 'I' && (target.classList.contains('fas') || target.classList.contains('far') || target.classList.contains('fab') || target.classList.contains('fa'))
    const containsIcon = target.querySelector && target.querySelector('i.fas, i.far, i.fab, i.fa')
    const hasIconDataType = target.getAttribute('data-element-type')?.includes('icon')
    const parentHasIconDataType = target.parentElement?.getAttribute('data-element-type')?.includes('icon')
    
    console.log('DEBUG: Icon detection checks:', {
      isIconElement,
      containsIcon: !!containsIcon,
      hasIconDataType,
      parentHasIconDataType,
      targetTag: target.tagName
    })
    
    if (isIconElement || (containsIcon && hasIconDataType) || (target.tagName === 'SPAN' && hasIconDataType) || (isIconElement && parentHasIconDataType)) {
      console.log('DEBUG: Icon click detected on:', target.tagName, target.className)
      e.preventDefault()
      e.stopPropagation()
      
      // Find the component index
      let parent = target.parentElement
      let componentIndex = null
      while (parent && componentIndex === null) {
        if (parent.hasAttribute('data-component-index')) {
          componentIndex = parseInt(parent.getAttribute('data-component-index') || '', 10)
          break
        }
        parent = parent.parentElement
      }
      
      // Extract icon path from data-element-type attribute
      let elementTypeAttr = target.getAttribute('data-element-type')
      if (!elementTypeAttr && target.parentElement) {
        elementTypeAttr = target.parentElement.getAttribute('data-element-type')
      }
      
      if (elementTypeAttr && componentIndex !== null) {
        console.log('DEBUG: Element type attr:', elementTypeAttr)
        try {
          const elementTypes = JSON.parse(elementTypeAttr)
          const iconPathObj = elementTypes.find((item: any) => item.type === 'icon')
          console.log('DEBUG: Found icon path object:', iconPathObj)
          
          if (iconPathObj && iconPathObj.index_path) {
            console.log('DEBUG: Opening icon picker with path:', iconPathObj.index_path)
            dispatch(setIconPicker({
              isOpen: true,
              iconPath: iconPathObj.index_path,
              componentIndex: componentIndex
            }))
            return // Exit early to prevent other handlers
          }
        } catch (error) {
          console.error('Error parsing icon element type:', error)
        }
      }
    }
    
    // Check if this is an element with data-action that should execute an action
    // BUT NOT if the target itself has data-element-type (which means it's editable text)
    // ALSO NOT if the target is an image element (prioritize image editing over action execution)
    const actionElement = target.closest('[data-action]') || target.closest('a[href]')
    const isExternalLink = actionElement?.hasAttribute('data-external-link')
    const isImageElement = target.tagName === 'IMG' && target.hasAttribute('data-element-type')
    const isEditableElement = target.hasAttribute('data-element-type')
    
    console.log('EVENT HANDLER DEBUG: Action element check:', {
      actionElement: !!actionElement,
      isExternalLink,
      isImageElement,
      isEditableElement,
      targetTag: target.tagName,
      href: actionElement?.getAttribute('href'),
      dataAction: actionElement?.getAttribute('data-action')
    })
    
    if (actionElement && !isEditableElement && !isImageElement && !isExternalLink) {
      // This is an action element (button or link) and we didn't click directly on editable text or image
      const componentElement = actionElement.closest('[data-component-index]')
      if (componentElement) {
        const componentIndex = parseInt(componentElement.getAttribute('data-component-index') || '', 10)
        
        console.log('EVENT HANDLER DEBUG: Found action element:', {
          componentIndex,
          href: actionElement.getAttribute('href'),
          dataAction: actionElement.getAttribute('data-action'),
          tagName: actionElement.tagName
        })
        
        // Prevent default behavior and stop propagation
        e.preventDefault()
        e.stopPropagation()
        
        // Get the action data from Redux state and execute it
        executeButtonAction(componentIndex, actionElement as HTMLElement, shadowRoot, dispatch)
        return // Don't proceed with text editing for action clicks
      }
    }

    // Check if this is a button element that should execute an action (legacy support)
    const buttonElement = target.closest('button')
    const isImageInButton = target.tagName === 'IMG' && target.hasAttribute('data-element-type')
    
    if (buttonElement && !target?.hasAttribute('data-element-type') && !isImageInButton) {
      // This is a button click but not on an editable element or image
      // Check if the button has action data and execute it
      const componentElement = buttonElement.closest('[data-component-index]')
      if (componentElement) {
        const componentIndex = parseInt(componentElement.getAttribute('data-component-index') || '', 10)
        console.log('DEBUG: Button clicked, component index:', componentIndex)
        
        // Get the action data from Redux state and execute it
        executeButtonAction(componentIndex, buttonElement, shadowRoot, dispatch)
        return // Don't proceed with text editing for button clicks
      }
    }
    
    // Check if clicking on an editable element (only in edit mode)
    if (!editMode) return
    // Only consider direct clicks on editable elements or their immediate children
    let editableElement = null
    if (target?.hasAttribute('data-element-type')) {
      editableElement = target
    } else {
      // Check parent elements for data-element-type (up to 3 levels)
      let parent = target?.parentElement
      let depth = 0
      while (parent && depth < 3) {
        if (parent?.hasAttribute('data-element-type')) {
          editableElement = parent
          break
        }
        parent = parent.parentElement
        depth++
      }
    }
    
    // Special case: if clicking on overlay divs in Team/Projects components,
    // check if there's an image element in the same container
    if (!editableElement) {
      const container = target?.closest('.group, .relative')
      if (container) {
        const imageElement = container.querySelector('img[data-element-type]')
        if (imageElement) {
          // Check if the click is in the image area (not on text elements)
          const textElements = container.querySelectorAll('[data-element-type*="text"]')
          let isClickOnText = false
          textElements.forEach(textEl => {
            if (textEl.contains(target) || textEl === target) {
              isClickOnText = true
            }
          })
          
          // If not clicking on text, treat as image click
          if (!isClickOnText) {
            editableElement = imageElement
          }
        }
      }
    }
    
    if (editableElement) {
      console.log('DEBUG: Element-level editing triggered')
      console.log('DEBUG: Target element:', target)
      console.log('DEBUG: Editable element:', editableElement)
      
      // Find nearest parent with data-component-index
      let parent = target.parentElement
      let componentIndex = null
      let searchDepth = 0
      while (parent && componentIndex === null && searchDepth < 10) {
        console.log(`DEBUG: Checking parent at depth ${searchDepth}:`, parent.tagName, parent.getAttribute('data-component-index'))
        if (parent.hasAttribute('data-component-index')) {
          componentIndex = parseInt(parent.getAttribute('data-component-index') || '', 10)
          console.log('DEBUG: Found component index:', componentIndex, 'at element:', parent)
          break
        }
        parent = parent.parentElement
        searchDepth++
      }
      
      if (componentIndex === null) {
        console.log('DEBUG: Could not find component index, trying editableElement closest')
        const closestComponent = editableElement.closest('[data-component-index]')
        if (closestComponent) {
          componentIndex = parseInt(closestComponent.getAttribute('data-component-index') || '', 10)
          console.log('DEBUG: Found component index via closest:', componentIndex)
        }
      }
      // Parse data-element-type
      let elementTypes = []
      try {
        // Accept both single and double quotes for now
        let jsonStr = editableElement.getAttribute('data-element-type')
        if (jsonStr) {
          jsonStr = jsonStr.replace(/'/g, '"')
          elementTypes = JSON.parse(jsonStr)
        }
      } catch (err) {
        console.error('Failed to parse data-element-type:', err)
      }
      
      // Check if this is an image element
      const imageType = elementTypes.find((t: any) => t.type === 'image')
      if (imageType) {
        console.log('DEBUG: Image element clicked, opening image source choice modal')
        console.log('DEBUG: Image path:', imageType.index_path)
        console.log('DEBUG: Component index:', componentIndex)
        
        // Prevent default behavior for image editing (e.g., link navigation)
        e.preventDefault()
        e.stopPropagation()
        
        // Dispatch action to open image source choice modal
        dispatch(setImageSourceChoice({
          isOpen: true,
          imagePath: imageType.index_path,
          componentIndex: componentIndex
        }))
        console.log('DEBUG: setImageSourceChoice action dispatched')
        return // Exit early for image elements
      }
      
      // Find text and style type index paths for non-image elements
      const textType = elementTypes.find((t: any) => t.type === 'text')
      const styleType = elementTypes.find((t: any) => t.type === 'style')
      
      // Set Redux state for element-level editing
      dispatch({
        type: 'builder/setCurrentElement',
        payload: {
          currentTextPath: textType ? textType.index_path : null,
          currentStylePath: styleType ? styleType.index_path : null,
          currentComponent: componentIndex,
          currentComponentLevel: false,
        }
      })
    } else {
      console.log('DEBUG: Checking for component-level editing')
      // Check if clicking on component background (not on an editable element)
      // First try to find the wrapper div with data-component-index
      const wrapperElement = target.closest('[data-component-index]')
      if (wrapperElement) {
        const componentIndex = parseInt(wrapperElement.getAttribute('data-component-index') || '', 10)
        console.log('DEBUG: Found wrapper element, index:', componentIndex)
        if (!isNaN(componentIndex)) {
          console.log('DEBUG: Component-level editing triggered for component:', componentIndex)
          // Set Redux state for component-level editing
          dispatch({
            type: 'builder/setCurrentElement',
            payload: {
              currentTextPath: null,
              currentStylePath: null,
              currentComponent: componentIndex,
              currentComponentLevel: true,
            }
          })
        }
      } else {
        // Fallback: check if we're inside a component but look for the wrapper
        const componentElement = target.closest('[data-component]')
        console.log('DEBUG: Found component element:', componentElement)
        if (componentElement) {
          // Look for the parent wrapper that should have data-component-index
          const parentWrapper = componentElement.parentElement?.closest('[data-component-index]')
          if (parentWrapper) {
            const componentIndex = parseInt(parentWrapper.getAttribute('data-component-index') || '', 10)
            console.log('DEBUG: Found parent wrapper, index:', componentIndex)
            if (!isNaN(componentIndex)) {
              console.log('DEBUG: Component-level editing triggered for component:', componentIndex)
              dispatch({
                type: 'builder/setCurrentElement',
                payload: {
                  currentTextPath: null,
                  currentStylePath: null,
                  currentComponent: componentIndex,
                  currentComponentLevel: true,
                }
              })
            }
          } else {
            console.log('DEBUG: No parent wrapper with data-component-index found')
          }
        } else {
          console.log('DEBUG: No component element found')
        }
      }
    }
  }
  
  shadowRoot.addEventListener('mouseover', handleMouseOver)
  shadowRoot.addEventListener('mouseout', handleMouseOut)
  shadowRoot.addEventListener('click', handleClick)

  // Cleanup
  return () => {
    shadowRoot.removeEventListener('mouseover', handleMouseOver)
    shadowRoot.removeEventListener('mouseout', handleMouseOut)
    shadowRoot.removeEventListener('click', handleClick)
  }
}

// Event delegation handlers for Playground Shadow DOM
import { setCurrentElement, setImageSourceChoice, setIconPicker } from '@/redux/slices/builder.slice'
import { AppDispatch } from '@/redux/store'
import { executeAction } from '@/utils/actionHandler'

export function getEditableHandlers(shadowRoot: ShadowRoot, dispatch: AppDispatch) {
  // Add CSS for blue border
  const style = document.createElement('style')
  style.textContent = `
    .dq-editable-hover {
      outline: 2px solid #2563eb !important;
      outline-offset: 2px !important;
      cursor: pointer;
    }
  `
  shadowRoot.appendChild(style)

  const handleMouseOver = (e: Event) => {
    if (!editMode) return
    const target = e.target as HTMLElement
    if (target?.getAttribute('data-editable') === 'true') {
      target.classList.add('dq-editable-hover')
    }
  }
  
  const handleMouseOut = (e: Event) => {
    if (!editMode) return
    const target = e.target as HTMLElement
    if (target?.getAttribute('data-editable') === 'true') {
      target.classList.remove('dq-editable-hover')
    }
  }
  
  const handleClick = (e: Event) => {
    const target = e.target as HTMLElement
    
    // Check if clicked element is a Font Awesome icon or contains one
    const isIconElement = target.tagName === 'I' && (target.classList.contains('fas') || target.classList.contains('far') || target.classList.contains('fab') || target.classList.contains('fa'))
    const containsIcon = target.querySelector && target.querySelector('i.fas, i.far, i.fab, i.fa')
    const hasIconDataType = target.getAttribute('data-element-type')?.includes('icon')
    const parentHasIconDataType = target.parentElement?.getAttribute('data-element-type')?.includes('icon')
    
    console.log('DEBUG: Icon detection checks:', {
      isIconElement,
      containsIcon: !!containsIcon,
      hasIconDataType,
      parentHasIconDataType,
      targetTag: target.tagName
    })
    
    if (isIconElement || (containsIcon && hasIconDataType) || (target.tagName === 'SPAN' && hasIconDataType) || (isIconElement && parentHasIconDataType)) {
      console.log('DEBUG: Icon click detected on:', target.tagName, target.className)
      console.log('DEBUG: Parent has icon data:', parentHasIconDataType)
      console.log('DEBUG: Target has icon data:', hasIconDataType)
      e.preventDefault()
      e.stopPropagation()
      
      // Find the component index
      let parent = target.parentElement
      let componentIndex = null
      while (parent && componentIndex === null) {
        if (parent.hasAttribute('data-component-index')) {
          componentIndex = parseInt(parent.getAttribute('data-component-index') || '', 10)
          break
        }
        parent = parent.parentElement
      }
      
      // Extract icon path from data-element-type attribute (check target and parent)
      let elementTypeAttr = target.getAttribute('data-element-type')
      let elementWithData = target
      
      // If target doesn't have data-element-type, check parent (for <i> inside <span>)
      if (!elementTypeAttr && target.parentElement) {
        elementTypeAttr = target.parentElement.getAttribute('data-element-type')
        elementWithData = target.parentElement
      }
      
      if (elementTypeAttr && componentIndex !== null) {
        console.log('DEBUG: Element type attr:', elementTypeAttr)
        try {
          const elementTypes = JSON.parse(elementTypeAttr)
          console.log('DEBUG: Parsed element types:', elementTypes)
          const iconPathObj = elementTypes.find((item: any) => item.type === 'icon')
          console.log('DEBUG: Found icon path object:', iconPathObj)
          
          if (iconPathObj && iconPathObj.index_path) {
            // Use the exact path from the icon type
            let iconPath = iconPathObj.index_path
            console.log('DEBUG: Using icon path:', iconPath)
            
            dispatch(setIconPicker({
              isOpen: true,
              iconPath: iconPath,
              componentIndex: componentIndex
            }))
            return
          }
        } catch (error) {
          console.error('Error parsing icon element type:', error)
        }
      }
    }
    
    // Regular editable element handling
    if (target?.getAttribute('data-editable') === 'true') {
      let parent = target.parentElement
      let componentIndex = null
      while (parent && componentIndex === null) {
        if (parent.hasAttribute('data-component-index')) {
          componentIndex = parseInt(parent.getAttribute('data-component-index') || '', 10)
          break
        }
        parent = parent.parentElement
      }
      dispatch(
        setCurrentElement({
          currentTextPath: target.getAttribute('data-editable-name'),
          currentComponent: componentIndex
        })
      )
    }
  }
  
  return { handleMouseOver, handleMouseOut, handleClick }
}
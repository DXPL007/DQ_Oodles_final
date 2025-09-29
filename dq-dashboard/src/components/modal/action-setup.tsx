import React, { useState, useEffect } from 'react'
import { X, Link, ExternalLink, MousePointer, Settings } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { setPages, updateSharedComponent } from '@/redux/slices/builder.slice'

interface ActionSetupModalProps {
  isOpen: boolean
  onClose: () => void
  elementPath: string // Path to the element that needs action (e.g., "buttonAction" or "buttons[0].action")
  componentIndex: number
}

interface ActionConfig {
  type: 'scroll_to_component' | 'navigate_to_page' | 'open_url' | 'custom'
  name: string
  target: string
  pageId?: string
  options: {
    smooth?: boolean
    offset?: number
    newTab?: boolean
  }
}

const ActionSetupModal: React.FC<ActionSetupModalProps> = ({
  isOpen,
  onClose,
  elementPath,
  componentIndex
}) => {
  const dispatch = useAppDispatch()
  const { pages, currentPage } = useAppSelector((s) => s.builder)
  
  const [actionConfig, setActionConfig] = useState<ActionConfig>({
    type: 'scroll_to_component',
    name: '',
    target: '',
    options: {
      smooth: true,
      offset: -50,
      newTab: true
    }
  })

  const [availableComponents, setAvailableComponents] = useState<string[]>([])
  const [availablePages, setAvailablePages] = useState<Array<{id: string, name: string, path: string}>>([])

  // Get current action data if it exists
  useEffect(() => {
    if (isOpen && currentPage !== null && pages[currentPage]?.components[componentIndex]) {
      const component = pages[currentPage].components[componentIndex]
      const currentAction = getValueByPath(component.data, elementPath)
      
      if (currentAction) {
        setActionConfig({
          type: currentAction.type || 'scroll_to_component',
          name: currentAction.name || '',
          target: currentAction.target || '',
          pageId: currentAction.pageId || '',
          options: {
            smooth: currentAction.options?.smooth ?? true,
            offset: currentAction.options?.offset ?? -50,
            newTab: currentAction.options?.newTab ?? true
          }
        })
      } else {
        // Reset to defaults for new action
        setActionConfig({
          type: 'scroll_to_component',
          name: '',
          target: '',
          options: {
            smooth: true,
            offset: -50,
            newTab: true
          }
        })
      }
    }
  }, [isOpen, currentPage, componentIndex, elementPath, pages])

  // Get available components and pages
  useEffect(() => {
    if (isOpen && currentPage !== null) {
      // Get components from current page
      const components = pages[currentPage]?.components?.map(comp => comp.component?.name).filter(Boolean) || []
      setAvailableComponents(components)
      
      // Get all pages
      const pageList = pages.map(page => ({
        id: page.id,
        name: page.name,
        path: page.path
      }))
      setAvailablePages(pageList)
    }
  }, [isOpen, pages, currentPage])

  const getValueByPath = (obj: any, path: string) => {
    return path.split('.').reduce((o, k) => {
      if (k.includes('[') && k.includes(']')) {
        const arrayKey = k.substring(0, k.indexOf('['))
        const index = parseInt(k.substring(k.indexOf('[') + 1, k.indexOf(']')))
        return (o || {})[arrayKey]?.[index]
      }
      return (o || {})[k]
    }, obj)
  }

  const setValueByPath = (obj: any, path: string, value: any) => {
    console.log('setValueByPath DEBUG: Setting path:', path, 'to value:', value)
    
    // Parse the path properly - handle cases like navItems[5].action
    const pathRegex = /(\w+)(?:\[(\d+)\])?/g
    const pathParts = []
    let match
    
    while ((match = pathRegex.exec(path)) !== null) {
      if (match[2] !== undefined) {
        // Array access like navItems[5]
        pathParts.push({ type: 'array', key: match[1], index: parseInt(match[2]) })
      } else {
        // Regular property like action
        pathParts.push({ type: 'property', key: match[1] })
      }
    }
    
    console.log('setValueByPath DEBUG: Parsed path parts:', pathParts)
    
    let current = obj
    
    // Navigate to the target location
    for (let i = 0; i < pathParts.length - 1; i++) {
      const part = pathParts[i]
      
      if (part.type === 'array') {
        if (!current[part.key]) current[part.key] = []
        if (!current[part.key][part.index]) current[part.key][part.index] = {}
        current = current[part.key][part.index]
      } else {
        if (!current[part.key]) current[part.key] = {}
        current = current[part.key]
      }
    }
    
    // Set the final value
    const lastPart = pathParts[pathParts.length - 1]
    if (lastPart.type === 'array') {
      if (!current[lastPart.key]) current[lastPart.key] = []
      current[lastPart.key][lastPart.index] = value
      console.log('setValueByPath DEBUG: Set array value at index', lastPart.index, ':', current[lastPart.key][lastPart.index])
    } else {
      current[lastPart.key] = value
      console.log('setValueByPath DEBUG: Set property value:', current[lastPart.key])
    }
    
    console.log('setValueByPath DEBUG: Final object:', obj)
    return obj
  }

  const handleSave = () => {
    if (currentPage === null) return

    console.log('ACTION SETUP: Saving action with config:', actionConfig)
    console.log('ACTION SETUP: Element path:', elementPath)
    console.log('ACTION SETUP: Component index from DOM:', componentIndex)
    console.log('ACTION SETUP: Current page:', currentPage)
    console.log('ACTION SETUP: All components on current page:', pages[currentPage]?.components?.map((c, i) => `${i}: ${c.component?.name}`))
    
    // Find the Hero component specifically since that's what we're looking for
    console.log('ACTION SETUP: Looking for Hero component with primaryButton path')
    
    // Create a deep copy of pages to avoid immutability issues
    const updatedPages = pages.map((page, pageIdx) => {
      if (pageIdx === currentPage) {
        return {
          ...page,
          components: page.components.map((comp, compIdx) => {
            // Look for the target component by index OR by component type and data structure
            const isTargetComponent = compIdx === componentIndex || 
              (elementPath.includes('navItems') && comp.component?.name === 'Navbar') ||
              (elementPath.includes('primaryButton') && comp.component?.name === 'Hero') ||
              (elementPath.includes('secondaryButton') && comp.component?.name === 'Hero')
            
            if (isTargetComponent) {
              console.log('ACTION SETUP: Found target component:', {
                name: comp.component?.name,
                index: compIdx,
                elementPath,
                dataKeys: Object.keys(comp.data || {})
              })
              console.log('ACTION SETUP: Looking for path:', elementPath)
              if (comp.component?.name === 'Hero') {
                console.log('ACTION SETUP: Hero - primaryButton:', comp.data.primaryButton)
                console.log('ACTION SETUP: Hero - secondaryButton:', comp.data.secondaryButton)
              }
              if (comp.component?.name === 'Navbar') {
                console.log('ACTION SETUP: Navbar - navItems:', comp.data.navItems?.map((item, i) => ({
                  index: i,
                  value: item.value,
                  href: item.href,
                  hasAction: !!item.action
                })))
              }
              
              const updatedData = JSON.parse(JSON.stringify(comp.data)) // Deep clone
              console.log('ACTION SETUP: Cloned data:', updatedData)
              
              try {
                setValueByPath(updatedData, elementPath, actionConfig)
                console.log('ACTION SETUP: Successfully set action at path:', elementPath)
                console.log('ACTION SETUP: New value:', getValueByPath(updatedData, elementPath))
                
                // Special logging for navbar items
                if (elementPath.includes('navItems') && updatedData.navItems) {
                  console.log('ACTION SETUP: Updated navItems:', updatedData.navItems.map((item, i) => ({
                    index: i,
                    value: item.value,
                    href: item.href,
                    hasAction: !!item.action,
                    action: item.action
                  })))
                }
              } catch (error) {
                console.error('ACTION SETUP: Error setting value by path:', error)
                return comp // Return original component if there's an error
              }
              
              return {
                ...comp,
                data: updatedData
              }
            }
            return comp
          })
        }
      }
      return page
    })
    
    console.log('ACTION SETUP: Dispatching updated pages')
    
    // Check if this is a shared component (navbar/footer) and use appropriate update method
    const currentComponent = updatedPages[currentPage].components[componentIndex]
    const componentName = currentComponent?.component?.name
    const isSharedComponent = componentName === 'Navbar' || componentName === 'navbar_section' || 
                            componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section'
    
    if (isSharedComponent) {
      console.log(`ACTION SETUP: Updating shared component ${componentName} (ID: ${currentComponent.component_id})`)
      dispatch(updateSharedComponent({
        componentId: currentComponent.component_id,
        componentName: componentName,
        data: currentComponent.data,
        properties: currentComponent.properties,
        ai_instructions: currentComponent.ai_instructions
      }))
    } else {
      dispatch(setPages(updatedPages))
    }
    
    onClose()
  }

  const handleRemoveAction = () => {
    if (currentPage === null) return

    // Create a deep copy of pages to avoid immutability issues
    const updatedPages = pages.map((page, pageIdx) => {
      if (pageIdx === currentPage) {
        return {
          ...page,
          components: page.components.map((comp, compIdx) => {
            if (compIdx === componentIndex) {
              return {
                ...comp,
                data: setValueByPath(comp.data, elementPath, null)
              }
            }
            return comp
          })
        }
      }
      return page
    })
    
    dispatch(setPages(updatedPages))
    onClose()
  }

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'scroll_to_component': return <MousePointer className="w-4 h-4" />
      case 'navigate_to_page': return <Link className="w-4 h-4" />
      case 'open_url': return <ExternalLink className="w-4 h-4" />
      case 'custom': return <Settings className="w-4 h-4" />
      default: return <MousePointer className="w-4 h-4" />
    }
  }

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 pb-3">
          <h2 className="text-base font-semibold text-gray-900">Setup Action</h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="px-4 pb-4 space-y-3">
          {/* Action Type */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">
              Action Type
            </label>
            <div className="space-y-1">
              {[
                { type: 'scroll_to_component', label: 'Scroll to Section' },
                { type: 'navigate_to_page', label: 'Go to Page' },
                { type: 'open_url', label: 'Open Link' },
              ].map(({ type, label }) => (
                <button
                  key={type}
                  onClick={() => setActionConfig(prev => ({ ...prev, type: type as any }))}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-lg border transition-all ${
                    actionConfig.type === type
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {getActionIcon(type)}
                  <span className="text-sm font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Action Name */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">
              Action Name
            </label>
            <input
              type="text"
              value={actionConfig.name}
              onChange={(e) => setActionConfig(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Learn More Button"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Target Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {actionConfig.type === 'scroll_to_component' && 'Target Component'}
              {actionConfig.type === 'navigate_to_page' && 'Target Page'}
              {actionConfig.type === 'open_url' && 'URL'}
              {actionConfig.type === 'custom' && 'Target'}
            </label>
            
            {actionConfig.type === 'scroll_to_component' && (
              <select
                value={actionConfig.target}
                onChange={(e) => setActionConfig(prev => ({ ...prev, target: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a component...</option>
                {availableComponents.map(comp => (
                  <option key={comp} value={comp}>{comp}</option>
                ))}
              </select>
            )}

            {actionConfig.type === 'navigate_to_page' && (
              <select
                value={actionConfig.pageId || ''}
                onChange={(e) => {
                  const selectedPageId = e.target.value
                  const selectedPage = availablePages.find(p => p.id === selectedPageId)
                  if (selectedPage) {
                    // Find the actual page index in the pages array, not availablePages
                    const pageIndex = pages.findIndex(p => p.id === selectedPageId)
                    setActionConfig(prev => ({ 
                      ...prev, 
                      target: pageIndex.toString(),
                      pageId: selectedPageId,
                      name: `Navigate to ${selectedPage.name}`
                    }))
                  }
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a page...</option>
                {availablePages.map(page => (
                  <option key={page.id} value={page.id}>{page.name} ({page.path})</option>
                ))}
              </select>
            )}

            {(actionConfig.type === 'open_url' || actionConfig.type === 'custom') && (
              <input
                type="text"
                value={actionConfig.target}
                onChange={(e) => setActionConfig(prev => ({ ...prev, target: e.target.value }))}
                placeholder={actionConfig.type === 'open_url' ? 'https://example.com' : 'Custom target'}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            )}
          </div>

          {/* Options */}
          {/* <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-700">Options</h3>
            
            {actionConfig.type === 'scroll_to_component' && (
              <>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="smooth"
                    checked={actionConfig.options.smooth}
                    onChange={(e) => setActionConfig(prev => ({
                      ...prev,
                      options: { ...prev.options, smooth: e.target.checked }
                    }))}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="smooth" className="text-sm text-gray-700">
                    Smooth scrolling
                  </label>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Scroll Offset (pixels)
                  </label>
                  <input
                    type="number"
                    value={actionConfig.options.offset || 0}
                    onChange={(e) => setActionConfig(prev => ({
                      ...prev,
                      options: { ...prev.options, offset: parseInt(e.target.value) || 0 }
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </>
            )}

            {actionConfig.type === 'open_url' && (
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="newTab"
                  checked={actionConfig.options.newTab}
                  onChange={(e) => setActionConfig(prev => ({
                    ...prev,
                    options: { ...prev.options, newTab: e.target.checked }
                  }))}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="newTab" className="text-sm text-gray-700">
                  Open in new tab
                </label>
              </div>
            )}
          </div> */}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-gray-200">
          <button
            onClick={handleRemoveAction}
            className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
          >
            Remove Action
          </button>
          <div className="flex gap-2 justify-end pt-3 border-t border-gray-100">
            <button
              onClick={onClose}
              className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!actionConfig.name || !actionConfig.target}
              className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ActionSetupModal
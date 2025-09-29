import React, { useState, useEffect } from 'react'
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, Plus, Minus, Link, Palette, ChevronRight, ExternalLink, MousePointer, Settings } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { setPages, setActionSetup, setEditModalOpen, setCurrentElement } from '@/redux/slices/builder.slice'

function getValueByPath(obj: any, path: string) {
  // Supports dot and bracket notation, e.g. "services[0].name"
  // This function retrieves the value at the specified path in the object
  return path
    .replace(/\[(\w+)\]/g, '.$1')
    .split('.')
    .reduce((o, k) => (o || {})[k], obj)
}

function setValueByPath(obj: any, path: string, value: any) {
  // Supports dot and bracket notation, e.g. "services[0].name"
  // This function sets the value at the specified path in the object
  const keys = path.replace(/\[(\w+)\]/g, '.$1').split('.')
  let o = obj
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i]
    const nextKey = keys[i + 1]
    // Check if the next key is a number (array index)
    const nextIsArrayIndex = !isNaN(Number(nextKey))
    
    // Check if the current key is a number (array index)
    const isArrayIndex = !isNaN(Number(key))
    
    if (isArrayIndex) {
      // Current key is an array index
      if (!Array.isArray(o)) {
        console.warn(`Expected array at path but found:`, typeof o, o)
        return
      }
      // Ensure array has enough elements
      const index = Number(key)
      while (o.length <= index) {
        o.push({})
      }
      // Ensure the array element is an object or array based on next key
      if (!o[index] || typeof o[index] !== 'object') {
        o[index] = nextIsArrayIndex ? [] : {}
      }
      o = o[index]
    } else {
      // Current key is a property name
      // Create the property if it doesn't exist
      if (!o[key] || typeof o[key] !== 'object') {
        // Create array if next key is array index, otherwise create object
        o[key] = nextIsArrayIndex ? [] : {}
      }
      o = o[key]
    }
  }
  // Ensure o is not null or undefined before setting the property
  if (o && typeof o === 'object') {
    o[keys[keys.length - 1]] = value
  }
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

const EditElementModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const dispatch = useAppDispatch()
  const { pages, currentPage, currentComponent, currentTextPath, currentStylePath, editModalOpen } = useAppSelector((s) => s.builder)
  const [inputValue, setInputValue] = useState('')
  const [style, setStyle] = useState<any>({})
  const [showActionSetup, setShowActionSetup] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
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

  // Load current value and style
  useEffect(() => {
    if (
      open &&
      typeof currentPage === 'number' &&
      typeof currentComponent === 'number' &&
      pages[currentPage]?.components
    ) {
      // Sort components by order_index to match playground rendering order
      const sortedComponents = [...pages[currentPage].components].sort((a, b) => a.order_index - b.order_index);
      const component = sortedComponents[currentComponent];
      
      if (component) {
        const data = component.data;
        if (currentTextPath) {
          const value = getValueByPath(data, currentTextPath)
          setInputValue(typeof value === 'string' ? value : '')
        } else {
          setInputValue('')
        }
        if (currentStylePath) {
          const styleObj = getValueByPath(data, currentStylePath)
          setStyle(typeof styleObj === 'object' && styleObj !== null ? styleObj : {})
        } else {
          setStyle({})
        }
      }
    }
  }, [open, pages, currentPage, currentComponent, currentTextPath, currentStylePath])

  // Get available components and pages for action setup - ALWAYS call this hook
  useEffect(() => {
    if (open && showActionSetup && currentPage !== null) {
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
  }, [open, showActionSetup, pages, currentPage])

  // Load current action data when showing action setup - ALWAYS call this hook
  useEffect(() => {
    if (open && showActionSetup && currentPage !== null && currentComponent !== null && currentTextPath) {
      const sortedComponents = [...pages[currentPage].components].sort((a, b) => a.order_index - b.order_index)
      const component = sortedComponents[currentComponent]
      
      if (component) {
        // Determine the action path based on the text path
        let actionPath = ''
        if (currentTextPath.includes('buttonText')) {
          actionPath = 'buttonAction'
        } else if (currentTextPath.includes('ctaButton.value')) {
          actionPath = 'ctaButton.action'
        } else if (currentTextPath.includes('navItems[')) {
          const match = currentTextPath.match(/navItems\[(\d+)\]/)
          if (match) {
            actionPath = `navItems[${match[1]}].action`
          }
        } else if (currentTextPath.includes('ctaButtons[')) {
          const match = currentTextPath.match(/ctaButtons\[(\d+)\]/)
          if (match) {
            actionPath = `ctaButtons[${match[1]}].action`
          }
        } else if (currentTextPath.includes('buttons[')) {
          const match = currentTextPath.match(/buttons\[(\d+)\]/)
          if (match) {
            actionPath = `buttons[${match[1]}].action`
          }
        } else if (currentTextPath.includes('socialLinks[')) {
          const match = currentTextPath.match(/socialLinks\[(\d+)\]/)
          if (match) {
            actionPath = `socialLinks[${match[1]}].action`
          }
        }
        
        if (actionPath) {
          const currentAction = getValueByPath(component.data, actionPath)
          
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
      }
    }
  }, [open, showActionSetup, currentPage, currentComponent, currentTextPath, pages])

  if (!open) return null

  // Style button toggle helpers
  const toggleStyle = (key: string, val: any) => {
    setStyle((prev: any) => ({
      ...prev,
      [key]: prev[key] === val ? undefined : val
    }))
  }

  const handleAlign = (align: 'left' | 'center' | 'right') => {
    setStyle((prev: any) => ({
      ...prev,
      textAlign: prev.textAlign === align ? undefined : align
    }))
  }

  const handleFontSizeChange = (change: number) => {
    setStyle((prev: any) => {
      // Get current font size or default to 16px if no size is set
      const currentSize = prev.fontSize ? parseInt(prev.fontSize) : 16
      const newSize = Math.max(8, Math.min(72, currentSize + change)) // Min 8px, Max 72px
      return {
        ...prev,
        fontSize: `${newSize}px`
      }
    })
  }

  const getCurrentFontSize = () => {
    if (style.fontSize) {
      return parseInt(style.fontSize) || null
    }
    return null
  }

  // Font options
  const fontOptions = [
    { value: 'inherit', label: 'Default' },
    { value: 'Arial, sans-serif', label: 'Arial' },
    { value: 'Helvetica, sans-serif', label: 'Helvetica' },
    { value: '"Times New Roman", serif', label: 'Times New Roman' },
    { value: 'Georgia, serif', label: 'Georgia' },
    { value: '"Courier New", monospace', label: 'Courier New' },
    { value: 'Verdana, sans-serif', label: 'Verdana' },
    { value: '"Trebuchet MS", sans-serif', label: 'Trebuchet MS' },
    { value: '"Comic Sans MS", cursive', label: 'Comic Sans MS' },
    { value: 'Impact, sans-serif', label: 'Impact' },
    { value: '"Lucida Console", monospace', label: 'Lucida Console' },
    { value: '"Palatino Linotype", serif', label: 'Palatino' },
    { value: 'Tahoma, sans-serif', label: 'Tahoma' },
    { value: '"Century Gothic", sans-serif', label: 'Century Gothic' },
    { value: '"Book Antiqua", serif', label: 'Book Antiqua' }
  ]

  const handleSave = async () => {
    if (
      typeof currentPage !== 'number' ||
      typeof currentComponent !== 'number'
    ) return
    
    setIsSaving(true)
    setSaveMessage('')

    const newPages = [...pages]
    const currentPageData = newPages[currentPage]
    
    // Sort components by order_index to match playground rendering order
    const sortedComponents = [...currentPageData.components].sort((a, b) => a.order_index - b.order_index);
    const componentToEdit = sortedComponents[currentComponent];
    
    if (!componentToEdit) return;
    
    // Find the original index of this component in the unsorted array
    const originalIndex = currentPageData.components.findIndex(comp => comp.id === componentToEdit.id);
    if (originalIndex === -1) return;
    
    const component = { ...currentPageData.components[originalIndex] }
    const data = JSON.parse(JSON.stringify(component.data))

    // Set value at text path
    if (currentTextPath) {
      setValueByPath(data, currentTextPath, inputValue)
    }
    // Set style at style path
    if (currentStylePath) {
      setValueByPath(data, currentStylePath, style)
    }

    component.data = data
    
    // Update the component in the original array position
    const updatedComponents = [...currentPageData.components];
    updatedComponents[originalIndex] = component;
    
    newPages[currentPage] = {
      ...currentPageData,
      components: updatedComponents
    }

    dispatch(setPages(newPages))
    
    // Show success message
    setSaveMessage('Changes saved successfully!')
    setTimeout(() => setSaveMessage(''), 2000)
    setIsSaving(false)
    // Don't close modal after saving - let user close it manually
  }

  // Check if current element is a button that can have actions
  const isButtonElement = () => {
    if (!currentTextPath) return false
    return currentTextPath.includes('button') || 
           currentTextPath.includes('Button') ||
           currentTextPath.includes('ctaButton') ||
           currentTextPath.includes('navItems[') ||
           currentTextPath.includes('ctaButtons[')
  }


  // Handle action setup
  const handleSetupAction = () => {
    setShowActionSetup(true)
  }

  // Handle action save
  const handleSaveAction = async () => {
    if (currentPage === null || currentComponent === null || !currentTextPath) return
    
    setIsSaving(true)
    setSaveMessage('')

    // Determine the action path based on the text path
    let actionPath = ''
    if (currentTextPath.includes('buttonText')) {
      actionPath = 'buttonAction'
    } else if (currentTextPath.includes('ctaButton.value')) {
      actionPath = 'ctaButton.action'
    } else if (currentTextPath.includes('navItems[')) {
      const match = currentTextPath.match(/navItems\[(\d+)\]/)
      if (match) {
        actionPath = `navItems[${match[1]}].action`
      }
    } else if (currentTextPath.includes('ctaButtons[')) {
      const match = currentTextPath.match(/ctaButtons\[(\d+)\]/)
      if (match) {
        actionPath = `ctaButtons[${match[1]}].action`
      }
    } else if (currentTextPath.includes('buttons[')) {
      const match = currentTextPath.match(/buttons\[(\d+)\]/)
      if (match) {
        actionPath = `buttons[${match[1]}].action`
      }
    } else if (currentTextPath.includes('socialLinks[')) {
      const match = currentTextPath.match(/socialLinks\[(\d+)\]/)
      if (match) {
        actionPath = `socialLinks[${match[1]}].action`
      }
    }

    if (actionPath) {
      const newPages = [...pages]
      const currentPageData = newPages[currentPage]
      const sortedComponents = [...currentPageData.components].sort((a, b) => a.order_index - b.order_index)
      const componentToEdit = sortedComponents[currentComponent]
      
      if (!componentToEdit) return
      
      const originalIndex = currentPageData.components.findIndex(comp => comp.id === componentToEdit.id)
      if (originalIndex === -1) return
      
      const component = { ...currentPageData.components[originalIndex] }
      const data = JSON.parse(JSON.stringify(component.data))

      // Set action at the determined path
      setValueByPath(data, actionPath, actionConfig)

      component.data = data
      const updatedComponents = [...currentPageData.components]
      updatedComponents[originalIndex] = component
      
      newPages[currentPage] = {
        ...currentPageData,
        components: updatedComponents
      }

      dispatch(setPages(newPages))
      
      // Show success message
      setSaveMessage('Action saved successfully!')
      setTimeout(() => {
        setShowActionSetup(false)
        setSaveMessage('')
      }, 1500)
    }
    
    setIsSaving(false)
  }

  const handleClose = () => {
    console.log('EditElementModal handleClose called')
    dispatch(setEditModalOpen(false))
    // Reset current element to completely hide the modal
    dispatch(setCurrentElement({ 
      currentTextPath: null, 
      currentStylePath: null, 
      currentComponent: null, 
      currentComponentLevel: false 
    }))
    console.log('State reset dispatched')
    // Force a small delay and trigger a re-render to reset event handlers
    setTimeout(() => {
      console.log('onClose called after timeout')
      onClose()
      // Force a dummy state change to trigger event handler refresh
      dispatch(setCurrentElement({ 
        currentTextPath: null, 
        currentStylePath: null, 
        currentComponent: null, 
        currentComponentLevel: false 
      }))
    }, 100)
  }

  const toggleEditModal = () => {
    dispatch(setEditModalOpen(!editModalOpen))
  }

  // Don't render anything if modal is not open
  if (!open) return null

  return (
    <div
      className={`fixed top-0 right-0 h-full bg-white shadow-2xl z-50 transform transition-all duration-300 ease-in-out ${
        open ? (editModalOpen ? 'translate-x-0 w-96' : 'translate-x-0 w-16') : 'translate-x-full w-16'
      } border-l border-gray-200 flex flex-col`}
    >
      {/* Fixed Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          <h2 className="text-lg font-semibold text-gray-800">Edit Element</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleEditModal}
            className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow-sm transition-colors"
            title={editModalOpen ? "Collapse" : "Expand"}
          >
            <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${editModalOpen ? 'rotate-180' : 'rotate-0'}`} />
          </button>
          {editModalOpen && (
            <button
              onClick={handleClose}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Fixed Notification Bar - Absolutely positioned to prevent layout shift */}
      {saveMessage && (
        <div className="absolute top-16 left-0 right-0 z-10 px-4 py-3 bg-green-50 border-b border-green-200 shadow-sm">
          <div className="flex items-center gap-2 text-green-700 text-sm font-medium">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            {saveMessage}
          </div>
        </div>
      )}
        
      {/* Scrollable content - only show when expanded */}
      {editModalOpen && (
        <>
          <div className={`flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-gray-100 hover:scrollbar-thumb-blue-500 ${saveMessage ? 'pt-12' : ''}`}>
          {/* Text Input Section */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">Text Content</label>
            <input
              className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              style={{ 
                fontFamily: style.fontFamily || 'inherit',
                color: style.color || '#000000'
              }}
              autoFocus
              placeholder="Enter text content..."
            />
          </div>

          {/* Formatting Controls */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">Text Formatting</label>
            <div className="flex gap-2 flex-wrap">
          <button
            className={`px-3 py-2 rounded border transition-colors ${
              style.fontWeight === 'bold' 
                ? 'bg-blue-500 border-blue-500 text-white' 
                : 'bg-white border-gray-300 text-gray-600 hover:border-blue-400'
            }`}
            onClick={() => toggleStyle('fontWeight', 'bold')}
            type="button"
            title="Bold"
          >
            <Bold size={16} />
          </button>
          <button
            className={`px-3 py-2 rounded border transition-colors ${
              style.fontStyle === 'italic' 
                ? 'bg-blue-500 border-blue-500 text-white' 
                : 'bg-white border-gray-300 text-gray-600 hover:border-blue-400'
            }`}
            onClick={() => toggleStyle('fontStyle', 'italic')}
            type="button"
            title="Italic"
          >
            <Italic size={16} />
          </button>
          <button
            className={`px-3 py-2 rounded border transition-colors ${
              style.textDecoration === 'underline' 
                ? 'bg-blue-500 border-blue-500 text-white' 
                : 'bg-white border-gray-300 text-gray-600 hover:border-blue-400'
            }`}
            onClick={() => toggleStyle('textDecoration', 'underline')}
            type="button"
            title="Underline"
          >
            <Underline size={16} />
          </button>
          
          {/* Font Size Controls */}
          <div className="flex items-center gap-1 border border-gray-300 rounded px-2 py-1 bg-white">
            <button
              onClick={() => handleFontSizeChange(-2)}
              type="button"
              title="Decrease Font Size"
              className="hover:bg-gray-100 p-1 rounded transition-colors text-gray-600"
            >
              <Minus size={14} />
            </button>
            <span className="text-sm font-medium min-w-[2.5rem] text-center px-1 text-gray-700">
              {getCurrentFontSize() ? `${getCurrentFontSize()}px` : 'Auto'}
            </span>
            <button
              onClick={() => handleFontSizeChange(2)}
              type="button"
              title="Increase Font Size"
              className="hover:bg-gray-100 p-1 rounded transition-colors text-gray-600"
            >
              <Plus size={14} />
            </button>
          </div>
          
          <button
            className={`px-3 py-2 rounded border transition-colors ${
              style.textAlign === 'left' 
                ? 'bg-blue-500 border-blue-500 text-white' 
                : 'bg-white border-gray-300 text-gray-600 hover:border-blue-400'
            }`}
            onClick={() => handleAlign('left')}
            type="button"
            title="Align Left"
          >
            <AlignLeft size={16} />
          </button>
          <button
            className={`px-3 py-2 rounded border transition-colors ${
              style.textAlign === 'center' 
                ? 'bg-blue-500 border-blue-500 text-white' 
                : 'bg-white border-gray-300 text-gray-600 hover:border-blue-400'
            }`}
            onClick={() => handleAlign('center')}
            type="button"
            title="Align Center"
          >
            <AlignCenter size={16} />
          </button>
          <button
            className={`px-3 py-2 rounded border transition-colors ${
              style.textAlign === 'right' 
                ? 'bg-blue-500 border-blue-500 text-white' 
                : 'bg-white border-gray-300 text-gray-600 hover:border-blue-400'
            }`}
            onClick={() => handleAlign('right')}
            type="button"
            title="Align Right"
          >
            <AlignRight size={16} />
          </button>
            </div>
          </div>


          {/* Color Section */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">Text Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={style.color || '#000000'}
                onChange={(e) => setStyle((prev: any) => ({
                  ...prev,
                  color: e.target.value
                }))}
                className="w-10 h-10 border border-gray-300 rounded cursor-pointer"
                title="Text Color"
              />
              <span className="text-sm text-gray-600 font-mono">{style.color || '#000000'}</span>
            </div>
          </div>

          {/* Action Setup Section */}
          {isButtonElement() && (
            <div className="space-y-4 border-t border-gray-200 pt-4">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-gray-700">Button Actions</label>
                {!showActionSetup && (
                  <button
                    onClick={handleSetupAction}
                    type="button"
                    className="flex items-center gap-2 px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    Setup
                  </button>
                )}
              </div>

              {/* Display existing action if any */}
              {!showActionSetup && (() => {
                if (!currentTextPath || currentPage === null || currentComponent === null) return null
                
                const component = pages[currentPage]?.components[currentComponent]
                if (!component) return null
                
                // Determine action path
                let actionPath = ''
                if (currentTextPath.includes('buttonText')) {
                  actionPath = 'buttonAction'
                } else if (currentTextPath.includes('ctaButton.value')) {
                  actionPath = 'ctaButton.action'
                } else if (currentTextPath.includes('navItems[')) {
                  const match = currentTextPath.match(/navItems\[(\d+)\]/)
                  if (match) actionPath = `navItems[${match[1]}].action`
                } else if (currentTextPath.includes('ctaButtons[')) {
                  const match = currentTextPath.match(/ctaButtons\[(\d+)\]/)
                  if (match) actionPath = `ctaButtons[${match[1]}].action`
                } else if (currentTextPath.includes('buttons[')) {
                  const match = currentTextPath.match(/buttons\[(\d+)\]/)
                  if (match) actionPath = `buttons[${match[1]}].action`
                } else if (currentTextPath.includes('socialLinks[')) {
                  const match = currentTextPath.match(/socialLinks\[(\d+)\]/)
                  if (match) actionPath = `socialLinks[${match[1]}].action`
                }
                
                if (!actionPath) return null
                
                const existingAction = getValueByPath(component.data, actionPath)
                if (!existingAction) return null
                
                return (
                  <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded">
                    <div className="flex items-center gap-2 text-green-700 font-medium mb-2">
                      <ExternalLink className="w-4 h-4" />
                      Current Action
                    </div>
                    <div className="text-sm text-green-600 space-y-1">
                      <div><strong>Type:</strong> {existingAction.type?.replace('_', ' ')}</div>
                      {existingAction.name && <div><strong>Name:</strong> {existingAction.name}</div>}
                      {existingAction.target && <div><strong>Target:</strong> {existingAction.target}</div>}
                      {existingAction.pageId && <div><strong>Page:</strong> {existingAction.pageId}</div>}
                    </div>
                  </div>
                )
              })()}

              {showActionSetup && (
                <div className="space-y-4 bg-gray-50 p-4 rounded border border-gray-200">
                  {/* Action Type Selection */}
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-gray-600">Action Type</label>
                    <select
                      value={actionConfig.type}
                      onChange={(e) => setActionConfig(prev => ({ ...prev, type: e.target.value as any }))}
                      className="w-full text-sm border border-gray-300 px-2 py-1 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="scroll_to_component">Scroll to Component</option>
                      {/* <option value="navigate_to_page">Navigate to Page</option> */}
                      <option value="open_url">Open URL</option>
                    </select>
                  </div>

                  {/* Action Name */}
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-gray-600">Action Name</label>
                    <input
                      type="text"
                      value={actionConfig.name}
                      onChange={(e) => setActionConfig(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Go to About Section"
                      className="w-full text-sm border border-gray-300 px-2 py-1 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Target Selection based on type */}
                  {actionConfig.type === 'scroll_to_component' && (
                    <div className="space-y-2">
                      <label className="block text-xs font-medium text-gray-600">Target Component</label>
                      <select
                        value={actionConfig.target}
                        onChange={(e) => setActionConfig(prev => ({ ...prev, target: e.target.value }))}
                        className="w-full text-sm border border-gray-300 px-2 py-1 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">Select Component</option>
                        {availableComponents.map((comp, idx) => (
                          <option key={idx} value={comp}>{comp}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {actionConfig.type === 'navigate_to_page' && (
                    <div className="space-y-2">
                      <label className="block text-xs font-medium text-gray-600">Target Page</label>
                      <select
                        value={actionConfig.pageId}
                        onChange={(e) => {
                          const selectedPageId = e.target.value
                          const selectedPage = availablePages.find(p => p.id === selectedPageId)
                          if (selectedPage) {
                            // Find the actual page index in the pages array
                            const pageIndex = pages.findIndex(p => p.id === selectedPageId)
                            setActionConfig(prev => ({ 
                              ...prev, 
                              pageId: selectedPageId,
                              target: pageIndex.toString(),
                              name: `Navigate to ${selectedPage.name}`
                            }))
                          } else {
                            setActionConfig(prev => ({ ...prev, pageId: e.target.value }))
                          }
                        }}
                        className="w-full text-sm border border-gray-300 px-2 py-1 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">Select Page</option>
                        {availablePages.map((page) => (
                          <option key={page.id} value={page.id}>{page.name}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {actionConfig.type === 'open_url' && (
                    <div className="space-y-2">
                      <label className="block text-xs font-medium text-gray-600">URL</label>
                      <input
                        type="url"
                        value={actionConfig.target}
                        onChange={(e) => setActionConfig(prev => ({ ...prev, target: e.target.value }))}
                        placeholder="https://example.com"
                        className="w-full text-sm border border-gray-300 px-2 py-1 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="newTab"
                          checked={actionConfig.options.newTab}
                          onChange={(e) => setActionConfig(prev => ({ 
                            ...prev, 
                            options: { ...prev.options, newTab: e.target.checked }
                          }))}
                          className="w-3 h-3"
                        />
                        <label htmlFor="newTab" className="text-xs text-gray-600">Open in new tab</label>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={handleSaveAction}
                      disabled={isSaving}
                      type="button"
                      className="flex-1 px-3 py-2 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSaving ? 'Saving...' : 'Save Action'}
                    </button>
                    <button
                      onClick={() => setShowActionSetup(false)}
                      disabled={isSaving}
                      type="button"
                      className="px-3 py-2 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
          </div>

          {/* Fixed Footer */}
          <div className="border-t border-gray-200 bg-white p-4 flex-shrink-0 space-y-3">
            <button 
              className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02]" 
              onClick={handleSave}
              disabled={isSaving}
              type="button"
            >
              {isSaving ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Saving Changes...
                </div>
              ) : (
                'Save Changes'
              )}
            </button>
            
            {/* Collapse Button */}
            <button
              onClick={toggleEditModal}
              className="w-full px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition-colors duration-200 flex items-center justify-center gap-2"
              title="Collapse Panel"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              Collapse Panel
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default EditElementModal
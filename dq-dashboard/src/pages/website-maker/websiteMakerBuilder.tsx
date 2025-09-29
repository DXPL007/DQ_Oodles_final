import { useRenderLogger } from '@/utils'
import { Playground } from './components'
import { PlaygroundSidebar } from './components'
import { useAppSelector, useAppDispatch } from '@/redux/hooks'
import { StockImagesModal, UploadMediaModal, ActionSetupModal, AddComponentModal, AddPageModal, SiteSettingsModal } from '@/components/modal'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useMeQuery } from '@/redux/api/auth.api.slice'
import { setLoggedInUser } from '@/redux/slices/session.slice'
import { setImageSelector, setUploadMediaSelector, setImageSourceChoice, setActionSetup, setPages, setCurrentPage, setEditMode, setSiteSettingsModal, updateProjectSettings, setProject, updateSharedComponent } from '@/redux/slices/builder.slice'
import { useUpdateProjectSettingsMutation } from '@/redux/api/builder.api.slice'
import { AVAILABLE_COMPONENTS } from './constants/availableComponents'
import IframeViewport from './components/IframeViewport'
import DeviceFrame from './components/DeviceFrame'

// UUID generator function with fallback for browsers that don't support crypto.randomUUID
const generateUUID = (): string => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  
  // Fallback UUID generator
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0
    const v = c === 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}

const websiteMakerBuilder = () => {
  useRenderLogger('DqBuilder')

  const { id: projectId } = useParams()

  // Redux hooks
  const dispatch = useAppDispatch()
  const { sidebarCollapsed, editModalOpen, imageSelector, uploadMediaSelector, imageSourceChoice, actionSetup, pages, currentPage, editMode, previewDevice, siteSettingsModal, project } = useAppSelector((state) => state.builder)
  const { loggedInUser } = useAppSelector((state) => state.session)
  
  // API mutations
  const [updateProjectSettingsAPI] = useUpdateProjectSettingsMutation()
  
  
  // Fetch user data
  const { data: userData, isLoading: userLoading } = useMeQuery()
  
  // Set user data in Redux when fetched
  useEffect(() => {
    if (userData && !loggedInUser) {
      dispatch(setLoggedInUser(userData))
    }
  }, [userData, loggedInUser, dispatch])

  // Reset edit mode to false (preview mode) when component mounts
  useEffect(() => {
    dispatch(setEditMode(false))
  }, [dispatch])
  
  // Modal states
  const [isStockImagesModalOpen, setIsStockImagesModalOpen] = useState(false)
  const [isUploadMediaModalOpen, setIsUploadMediaModalOpen] = useState(false)
  const [isAddComponentModalOpen, setIsAddComponentModalOpen] = useState(false)
  const [targetPageIndex, setTargetPageIndex] = useState<number | null>(null)
  const [isAddPageModalOpen, setIsAddPageModalOpen] = useState(false)
  const [isCreatingPage, setIsCreatingPage] = useState(false)
  const [isAddingComponent, setIsAddingComponent] = useState(false)

  const handleSelectStockImage = (image: any) => {
    // Handle the selected image - you can implement this based on your needs
    console.log('Selected image:', image)
    alert(`Selected image: ${image.description || 'Untitled'} by ${image.author}`)
  }

  // Helper function to set value by path in an object
  const setValueByPath = (obj: any, path: string, value: any) => {
    const keys = path.replace(/\[(\w+)\]/g, '.$1').split('.')
    let o = obj
    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i]
      // Create the object if it doesn't exist
      if (o[key] === undefined || o[key] === null) {
        o[key] = {}
      }
      o = o[key]
    }
    o[keys[keys.length - 1]] = value
  }

  const handleSelectImageForComponent = (image: any) => {
    if (!imageSelector.imagePath || imageSelector.componentIndex === null || currentPage === null) {
      console.error('Missing image selector data:', { imagePath: imageSelector.imagePath, componentIndex: imageSelector.componentIndex, currentPage })
      return
    }

    const currentPageData = pages[currentPage]
    
    if (!currentPageData || !currentPageData.components[imageSelector.componentIndex]) {
      console.error('Component not found:', { currentPageData: !!currentPageData, componentIndex: imageSelector.componentIndex, componentsLength: currentPageData?.components?.length })
      return
    }

    // Sort components by order_index to match the playground rendering order
    const sortedComponents = [...currentPageData.components].sort((a, b) => a.order_index - b.order_index)
    
    // Get the component and create a deep copy of its data
    const component = { ...sortedComponents[imageSelector.componentIndex] }
    const componentName = component.component?.name
    
    // Check if this is a shared component (navbar or footer)
    const isSharedComponent = componentName === 'Navbar' || componentName === 'navbar_section' || 
                            componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section'
    
    const data = JSON.parse(JSON.stringify(component.data))

    try {
      // Update the image value using the path
      setValueByPath(data, imageSelector.imagePath, image.qualities.regular || image.qualities.small)
    } catch (error) {
      console.error('Error setting value by path:', error, { path: imageSelector.imagePath, data })
      return
    }

    if (isSharedComponent) {
      console.log(`IMAGE UPLOAD: Updating shared component ${componentName} (ID: ${component.component_id})`)
      console.log(`IMAGE UPLOAD: Image path: ${imageSelector.imagePath}, Image URL: ${image.qualities.regular || image.qualities.small}`)
      
      // Use shared component update action
      dispatch(updateSharedComponent({
        componentId: component.component_id,
        componentName: componentName,
        data: data,
        properties: component.properties,
        ai_instructions: component.ai_instructions
      }))
    } else {
      // Regular component update (non-shared)
      console.log(`IMAGE UPLOAD: Updating regular component ${componentName}`)
      
      // Create a copy of pages to modify
      const newPages = [...pages]
      const newCurrentPageData = newPages[currentPage]
      
      // Find the original index of this component in the unsorted array
      const originalIndex = newCurrentPageData.components.findIndex(comp => comp.id === component.id)
      
      // Update the component data
      const updatedComponent = { ...component, data }
      
      // Update the component in the page
      const updatedComponents = [...newCurrentPageData.components]
      updatedComponents[originalIndex] = updatedComponent
      
      // Update the page
      newPages[currentPage] = {
        ...newCurrentPageData,
        components: updatedComponents
      }

      // Update Redux state
      dispatch(setPages(newPages))
    }
    
    // Close the image selector modal
    dispatch(setImageSelector({ isOpen: false }))
    
  }

  const handleSelectUploadedMedia = (media: any) => {
    // Handle the selected uploaded media
    console.log('Selected uploaded media:', media)
    alert(`Selected uploaded media: ${media.original_name}`)
  }

  const handleOpenAddComponent = (pageIndex: number) => {
    setTargetPageIndex(pageIndex)
    setIsAddComponentModalOpen(true)
  }

  const handleSelectComponent = async (component: any) => {
    if (targetPageIndex === null) return
    
    setIsAddingComponent(true)
    
    // Add a small delay for smooth transition
    await new Promise(resolve => setTimeout(resolve, 600))
    
    const newPages = [...pages]
    const page = newPages[targetPageIndex]
    if (!page) {
      setIsAddingComponent(false)
      return
    }
    
    // Function to find AI-generated data for this component type
    const findAIGeneratedData = (componentName: string) => {
      // Search through all pages for existing AI-generated data of this component type
      for (const searchPage of pages) {
        for (const existingComponent of searchPage.components) {
          if (existingComponent.component?.name === componentName) {
            // Found AI-generated data for this component type
            return JSON.parse(JSON.stringify(existingComponent.data))
          }
        }
      }
      return null
    }
    
    // Try to get AI-generated data, fallback to default data
    const aiData = findAIGeneratedData(component.name)
    const componentData = aiData || (component.data ? JSON.parse(JSON.stringify(component.data)) : {})
    
    // Create new component with proper structure matching PageComponent interface
    const newComponent = {
      id: Date.now(), // Use timestamp as numeric ID for compatibility
      project_page_id: page.id,
      component_id: component.id || Date.now(),
      ai_instructions: {
        examples: {},
        content_guidelines: {}
      },
      order_index: page.components.length,
      data: componentData,
      properties: {
        component_category: component.category || 'general'
      },
      ProjectPageId: page.id,
      component: component,
      isNew: true, // Add flag for animation
    }
    
    // Create updated page with new component
    const updatedPage = { ...page, components: [...page.components, newComponent] }
    newPages[targetPageIndex] = updatedPage
    
    
    dispatch(setPages(newPages))
    
    // Remove the isNew flag after animation completes
    setTimeout(() => {
      const updatedPagesAfterAnimation = [...newPages]
      const pageAfterAnimation = updatedPagesAfterAnimation[targetPageIndex]
      if (pageAfterAnimation) {
        const componentIndex = pageAfterAnimation.components.findIndex(c => c.id === newComponent.id)
        if (componentIndex !== -1) {
          const componentWithFlag = pageAfterAnimation.components[componentIndex] as any
          const { isNew, ...componentWithoutFlag } = componentWithFlag
          
          // Create a new components array to avoid read-only issues
          const updatedComponents = [...pageAfterAnimation.components]
          updatedComponents[componentIndex] = componentWithoutFlag
          
          // Create a new page object with updated components
          const updatedPageAfterAnimation = {
            ...pageAfterAnimation,
            components: updatedComponents
          }
          
          // Update the pages array
          updatedPagesAfterAnimation[targetPageIndex] = updatedPageAfterAnimation
          dispatch(setPages(updatedPagesAfterAnimation))
        }
      }
    }, 1000)
    
    // Close modal and reset states with a slight delay
    setTimeout(() => {
      setIsAddComponentModalOpen(false)
      setTargetPageIndex(null)
      setIsAddingComponent(false)
    }, 300)
  }

  const handleOpenAddPage = () => {
    setIsAddPageModalOpen(true)
  }

  // Site settings modal handlers
  const handleCloseSiteSettings = () => {
    dispatch(setSiteSettingsModal({ isOpen: false }))
  }

  const handleSaveSiteSettings = async (settings: any) => {
    try {
      // Update local state with complete settings
      dispatch(updateProjectSettings({ settings }))
      
      // If site name changed, update project name in backend
      if (settings.siteName && settings.siteName !== project?.name) {
        const updatedProject = { ...project, name: settings.siteName, settings }
        dispatch(setProject(updatedProject))
        
        // Save project name change to backend
        if (projectId && project) {
          try {
            await updateProjectSettingsAPI({ 
              projectId, 
              settings: {
                name: settings.siteName,
                font_style: project.font_style || 'minimalistic',
                security_code: project.security_code,
                description: settings.seo?.metaDescription || project.description || '',
              }
            }).unwrap()
            console.log('Project name updated in backend:', settings.siteName)
          } catch (backendError) {
            console.error('Failed to update project name in backend:', backendError)
            // Don't fail the whole save process for backend errors
          }
        }
      }
      
      // Analytics and other settings saved to Redux only
      console.log('Site settings saved to Redux successfully!', settings)
      
      // Show success message
      alert('Site settings saved successfully! Use "Test Injection" to inject analytics into the preview.')
      
    } catch (error) {
      console.error('Failed to save site settings:', error)
      alert('Failed to save site settings. Please try again.')
    }
  }

  const handleCreatePage = async (pageName: string) => {
    if (!projectId) {
      alert('Error: Project ID not found')
      return
    }
    
    setIsCreatingPage(true)
    
    // Add a delay for smooth transition
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const cleanName = pageName.toLowerCase().replace(/\s+/g, '-')
    
    // Function to find existing shared component data and IDs
    const findExistingSharedComponent = (componentName: string) => {
      // Search through all pages for existing shared component
      for (const searchPage of pages) {
        for (const existingComponent of searchPage.components) {
          if (existingComponent.component?.name === componentName) {
            // Found existing shared component - return complete component info
            return {
              id: existingComponent.id, // Use existing ID for sharing
              component_id: existingComponent.component_id, // Database component ID
              data: JSON.parse(JSON.stringify(existingComponent.data)), // Copy data
              component: existingComponent.component, // Component metadata
              properties: existingComponent.properties,
              ai_instructions: existingComponent.ai_instructions
            }
          }
        }
      }
      return null
    }

    // Get Navbar and Footer from available components
    const navbarTemplate = AVAILABLE_COMPONENTS.find(comp => comp.name === 'Navbar')
    const footerTemplate = AVAILABLE_COMPONENTS.find(comp => comp.name === 'Footer')
    
    // Create default components for new page
    const defaultComponents = []
    
    // Add Navbar at the top
    if (navbarTemplate) {
      // Try to get existing shared navbar, fallback to template data
      const existingNavbar = findExistingSharedComponent('Navbar')
      
      if (existingNavbar) {
        console.log(`NEW PAGE: Using existing shared navbar with ID ${existingNavbar.id} and ${existingNavbar.data.navItems?.length || 0} navItems`)
        defaultComponents.push({
          id: existingNavbar.id, // Use existing shared ID
          order_index: 0,
          component: existingNavbar.component,
          component_id: existingNavbar.component_id,
          data: existingNavbar.data,
          properties: existingNavbar.properties,
          ai_instructions: existingNavbar.ai_instructions
        })
      } else {
        console.log(`NEW PAGE: Creating new navbar (no existing shared navbar found)`)
        defaultComponents.push({
          id: generateUUID(),
          order_index: 0,
          component: {
            name: navbarTemplate.name,
            cdn_paths: navbarTemplate.cdn_paths,
          },
          data: { ...navbarTemplate.data }
        })
      }
    }
    
    // Add Footer at the bottom
    if (footerTemplate) {
      // Try to get existing shared footer, fallback to template data
      const existingFooter = findExistingSharedComponent('Footer')
      
      if (existingFooter) {
        console.log(`NEW PAGE: Using existing shared footer with ID ${existingFooter.id} and ${existingFooter.data.quickLinks?.length || 0} quickLinks`)
        defaultComponents.push({
          id: existingFooter.id, // Use existing shared ID
          order_index: 999,
          component: existingFooter.component,
          component_id: existingFooter.component_id,
          data: existingFooter.data,
          properties: existingFooter.properties,
          ai_instructions: existingFooter.ai_instructions
        })
      } else {
        console.log(`NEW PAGE: Creating new footer (no existing shared footer found)`)
        defaultComponents.push({
          id: generateUUID(),
          order_index: 999,
          component: {
            name: footerTemplate.name,
            cdn_paths: footerTemplate.cdn_paths,
          },
          data: { ...footerTemplate.data }
        })
      }
    }
    
    const newPage = {
      id: generateUUID(),
      project_id: projectId,
      name: cleanName,
      path: `/${cleanName}`,
      components: defaultComponents,
      isNew: true, // Add flag for animation
    }
    
    const updatedPages = [...pages, newPage]
    dispatch(setPages(updatedPages))
    
    // Add a slight delay before switching to the new page for smooth transition
    setTimeout(() => {
      dispatch(setCurrentPage(updatedPages.length - 1))
      
      // Remove the isNew flag after animation
      setTimeout(() => {
        const pagesAfterAnimation = updatedPages.map(page => {
          if (page.id === newPage.id) {
            const { isNew, ...pageWithoutFlag } = page as any
            return pageWithoutFlag
          }
          return page
        })
        dispatch(setPages(pagesAfterAnimation))
      }, 1000)
      
      setIsAddPageModalOpen(false)
      setIsCreatingPage(false)
    }, 400)
  }

  const handleSelectUploadedMediaForComponent = (media: any) => {
    if (!uploadMediaSelector.imagePath || uploadMediaSelector.componentIndex === null || currentPage === null) {
      console.error('Missing upload media selector data')
      return
    }

    const currentPageData = pages[currentPage]
    
    if (!currentPageData || !currentPageData.components[uploadMediaSelector.componentIndex]) {
      console.error('Component not found')
      return
    }

    // Get the component and create a deep copy of its data
    const component = { ...currentPageData.components[uploadMediaSelector.componentIndex] }
    const componentName = component.component?.name
    
    // Check if this is a shared component (navbar or footer)
    const isSharedComponent = componentName === 'Navbar' || componentName === 'navbar_section' || 
                            componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section'
    
    const data = JSON.parse(JSON.stringify(component.data))

    // Update the image value using the path
    setValueByPath(data, uploadMediaSelector.imagePath, media.path)

    if (isSharedComponent) {
      console.log(`MEDIA UPLOAD: Updating shared component ${componentName} (ID: ${component.component_id})`)
      console.log(`MEDIA UPLOAD: Media path: ${uploadMediaSelector.imagePath}, Media URL: ${media.path}`)
      
      // Use shared component update action
      dispatch(updateSharedComponent({
        componentId: component.component_id,
        componentName: componentName,
        data: data,
        properties: component.properties,
        ai_instructions: component.ai_instructions
      }))
    } else {
      // Regular component update (non-shared)
      console.log(`MEDIA UPLOAD: Updating regular component ${componentName}`)
      
      // Create a copy of pages to modify
      const newPages = [...pages]
      const newCurrentPageData = newPages[currentPage]
      
      // Update the component data
      const updatedComponent = { ...component, data }
      
      // Update the component in the page
      const updatedComponents = [...newCurrentPageData.components]
      updatedComponents[uploadMediaSelector.componentIndex] = updatedComponent
      
      // Update the page
      newPages[currentPage] = {
        ...newCurrentPageData,
        components: updatedComponents
      }

      // Update Redux state
      dispatch(setPages(newPages))
    }
    
    // Close the upload media selector modal
    dispatch(setUploadMediaSelector({ isOpen: false }))
    
    console.log('Uploaded image updated successfully:', media.path)
  }

  const iframeWidth = previewDevice === 'mobile' ? 305 : previewDevice === 'tablet' ? 616 : 0

  return (
    <>
      <section className="min-h-[calc(100vh-80px)] bg-gray-100">
        <div className="flex">
          {editMode && (
            <div className="h-[calc(100vh-80px)] scrollbar-hidden overflow-x-hidden border-r border-gray-200">
              <PlaygroundSidebar 
                onOpenStockImages={() => setIsStockImagesModalOpen(true)}
                onOpenUploadMedia={() => setIsUploadMediaModalOpen(true)}
                onOpenAddComponent={handleOpenAddComponent}
                onOpenAddPage={handleOpenAddPage}
              />
            </div>
          )}

          <div className={`mt-2 h-[calc(100vh-80px)] flex-1 overflow-y-auto transition-all duration-300 flex justify-center ${
            editMode ? (sidebarCollapsed ? 'ml-2' : 'ml-4') : 'ml-2'
          } ${editMode && editModalOpen ? 'mr-96' : 'mr-2'}`}>
            {iframeWidth > 0 ? (
              <DeviceFrame>
                <IframeViewport widthPx={iframeWidth}>
                  <Playground />
                </IframeViewport>
              </DeviceFrame>
            ) : (
              <div className="w-full">
                <Playground />
              </div>
            )}
          </div>
        </div>
      </section>
      
      {/* Stock Images Modal */}
      <StockImagesModal
        isOpen={isStockImagesModalOpen}
        onClose={() => setIsStockImagesModalOpen(false)}
        onSelectImage={handleSelectStockImage}
      />
      
      {/* Image Source Choice Modal */}
      {imageSourceChoice.isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => {
            dispatch(setImageSourceChoice({ isOpen: false }))
          }}></div>
          <div className="relative bg-white rounded-lg shadow-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Image Source</h3>
            <div className="space-y-3">
              <button
                onClick={() => {
                  // Close choice modal, open Pexels modal
                  dispatch(setImageSourceChoice({ isOpen: false }))
                  dispatch(setImageSelector({
                    isOpen: true,
                    imagePath: imageSourceChoice.imagePath,
                    componentIndex: imageSourceChoice.componentIndex
                  }))
                }}
                className="w-full p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Stock Images (Pexels)</h4>
                    <p className="text-sm text-gray-500">Browse free stock photos</p>
                  </div>
                </div>
              </button>
              
              <button
                onClick={() => {
                  // Close choice modal, open upload modal
                  dispatch(setImageSourceChoice({ isOpen: false }))
                  dispatch(setUploadMediaSelector({ 
                    isOpen: true, 
                    imagePath: imageSourceChoice.imagePath,
                    componentIndex: imageSourceChoice.componentIndex
                  }))
                }}
                className="w-full p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Upload from Device</h4>
                    <p className="text-sm text-gray-500">Use your own images</p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stock Images Modal for Components */}
      <StockImagesModal
        isOpen={imageSelector.isOpen}
        onClose={() => dispatch(setImageSelector({ isOpen: false }))}
        onSelectImage={handleSelectImageForComponent}
      />
      
      {/* Upload Media Modal for Components */}
      <UploadMediaModal
        isOpen={uploadMediaSelector.isOpen}
        onClose={() => dispatch(setUploadMediaSelector({ isOpen: false }))}
        onSelectMedia={handleSelectUploadedMediaForComponent}
      />
      
      {/* Upload Media Modal */}
      <UploadMediaModal
        isOpen={isUploadMediaModalOpen}
        onClose={() => setIsUploadMediaModalOpen(false)}
        onSelectMedia={handleSelectUploadedMedia}
      />

      {/* Add Component Modal */}
      <AddComponentModal
        isOpen={isAddComponentModalOpen}
        onClose={() => {
          if (!isAddingComponent) {
            setIsAddComponentModalOpen(false)
            setTargetPageIndex(null)
          }
        }}
        onSelectComponent={handleSelectComponent}
        isLoading={isAddingComponent}
      />

      {/* Add Page Modal */}
      <AddPageModal
        isOpen={isAddPageModalOpen}
        onClose={() => {
          if (!isCreatingPage) {
            setIsAddPageModalOpen(false)
          }
        }}
        onSubmit={handleCreatePage}
        isLoading={isCreatingPage}
      />

      {/* Action Setup Modal */}
      <ActionSetupModal
        isOpen={actionSetup?.isOpen || false}
        onClose={() => dispatch(setActionSetup({ isOpen: false }))}
        elementPath={actionSetup?.elementPath || ''}
        componentIndex={actionSetup?.componentIndex || 0}
      />

      {/* Site Settings Modal */}
      <SiteSettingsModal
        isOpen={siteSettingsModal.isOpen}
        onClose={handleCloseSiteSettings}
        onSave={handleSaveSiteSettings}
        projectSettings={project?.settings || project?.projectSettings}
        shadowRoot={(window as any).playgroundShadowRoot || null}
      />
    </>
  )
}

export default websiteMakerBuilder
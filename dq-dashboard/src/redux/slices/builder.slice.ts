import { Page, Project } from '@/utils/types'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { set } from 'store'
import { string } from 'yup'



const initialState = {
  project: {} as Project,
  pages: [] as Page[],
  currentPage: null as number | null,
  currentElement: null as string | null,
  currentTextPath: null as string | null,
  currentStylePath: null as string | null,
  currentComponent: null as number | null,
  currentComponentLevel: false as boolean, // New flag for component-level editing
  // Image selector state
  imageSelector: {
    isOpen: false,
    imagePath: null as string | null,
    componentIndex: null as number | null
  },
  // Upload media selector state
  uploadMediaSelector: {
    isOpen: false,
    imagePath: null as string | null,
    componentIndex: null as number | null
  },
  // Image source choice modal state
  imageSourceChoice: {
    isOpen: false,
    imagePath: null as string | null,
    componentIndex: null as number | null
  },
  // Action setup modal state
  actionSetup: {
    isOpen: false,
    elementPath: null as string | null,
    componentIndex: null as number | null
  },
  // Icon picker modal state
  iconPicker: {
    isOpen: false,
    iconPath: null as string | null,
    componentIndex: null as number | null
  },
  loading: false,
  error: null,
  sidebarCollapsed: true,
  editModalOpen: false, // Track edit modal state
  selectedPaletteIndex: 0, // Default palette index
  elementClickTimestamp: 0, // Track when element is clicked to force re-renders
  editMode: false as boolean, // Global edit mode to enable/disable editing UI
  previewDevice: 'desktop' as 'desktop' | 'tablet' | 'mobile',
  // Site settings modal state
  siteSettingsModal: {
    isOpen: false
  }
}

const builderSlice = createSlice({
  name: 'builder',
  initialState,
  reducers: {
    setProject: (state, action) => {
      state.project = action.payload
    },
    setPages: (state, action) => {
      state.pages = action.payload
    },
    updateSharedComponent: (state, action: PayloadAction<{ componentId: number; componentName: string; data: any; properties?: any; ai_instructions?: any }>) => {
      const { componentId, componentName, data, properties, ai_instructions } = action.payload
      console.log(`REDUX: Updating shared component ${componentName} (ID: ${componentId}) across all pages`)
      console.log(`REDUX: Received data:`, data)
      
      // Check if the incoming data has navItems with actions (for navbar)
      if (data.navItems) {
        console.log(`REDUX: Incoming navItems count: ${data.navItems.length}`)
        data.navItems.forEach((item: any, index: number) => {
          console.log(`REDUX: NavItem[${index}] - value: "${item.value}", has action: ${item.action ? 'YES' : 'NO'}`)
          if (item.action) {
            console.log(`REDUX: NavItem[${index}] action:`, item.action)
          }
        })
      }
      
      // Check if the incoming data has footer links (for footer)
      if (data.quickLinks) {
        console.log(`REDUX: Incoming quickLinks count: ${data.quickLinks.length}`)
        data.quickLinks.forEach((item: any, index: number) => {
          console.log(`REDUX: QuickLink[${index}] - value: "${item.value}", has action: ${item.action ? 'YES' : 'NO'}`)
          if (item.action) {
            console.log(`REDUX: QuickLink[${index}] action:`, item.action)
          }
        })
      }
      
      let updatedCount = 0
      
      // Create a deep clone of the data to ensure no reference issues
      const clonedData = JSON.parse(JSON.stringify(data))
      const clonedProperties = properties ? JSON.parse(JSON.stringify(properties)) : undefined
      const clonedAiInstructions = ai_instructions ? JSON.parse(JSON.stringify(ai_instructions)) : undefined
      
      // Update the component on all pages by matching component_id
      state.pages.forEach((page, pageIndex) => {
        page.components.forEach((component, componentIndex) => {
          if (component.component_id === componentId) {
            console.log(`REDUX: Before update - Page ${pageIndex} component ${componentIndex}:`)
            if (component.data.navItems) {
              component.data.navItems.forEach((item: any, index: number) => {
                console.log(`REDUX: Before - NavItem[${index}] - value: "${item.value}", has action: ${item.action ? 'YES' : 'NO'}`)
              })
            }
            
            // Use deep cloned data to prevent reference issues
            state.pages[pageIndex].components[componentIndex].data = JSON.parse(JSON.stringify(clonedData))
            if (clonedProperties !== undefined) {
              state.pages[pageIndex].components[componentIndex].properties = JSON.parse(JSON.stringify(clonedProperties))
            }
            if (clonedAiInstructions !== undefined) {
              state.pages[pageIndex].components[componentIndex].ai_instructions = JSON.parse(JSON.stringify(clonedAiInstructions))
            }
            
            console.log(`REDUX: After update - Page ${pageIndex} component ${componentIndex}:`)
            if (state.pages[pageIndex].components[componentIndex].data.navItems) {
              state.pages[pageIndex].components[componentIndex].data.navItems.forEach((item: any, index: number) => {
                console.log(`REDUX: After - NavItem[${index}] - value: "${item.value}", has action: ${item.action ? 'YES' : 'NO'}`)
              })
            }
            
            updatedCount++
          }
        })
      })
      
      console.log(`REDUX: Updated ${updatedCount} components with ID ${componentId}`)
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload
    },
    setCurrentElement: (state, action: PayloadAction<{ currentTextPath?: string | null; currentStylePath?: string | null; currentComponent: number | null; currentComponentLevel?: boolean }>) => {
      console.log('Redux setCurrentElement called with:', action.payload)
      console.log('Previous state:', { 
        currentTextPath: state.currentTextPath, 
        currentStylePath: state.currentStylePath, 
        currentComponent: state.currentComponent 
      })
      state.currentTextPath = action.payload.currentTextPath ?? null
      state.currentStylePath = action.payload.currentStylePath ?? null
      state.currentComponent = action.payload.currentComponent
      state.currentComponentLevel = action.payload.currentComponentLevel ?? false
      // Always update timestamp to force re-renders even for same element
      state.elementClickTimestamp = Date.now()
      console.log('New state:', { 
        currentTextPath: state.currentTextPath, 
        currentStylePath: state.currentStylePath, 
        currentComponent: state.currentComponent,
        timestamp: state.elementClickTimestamp
      })
      // If it's component-level editing, show the properties panel
      if (action.payload.currentComponentLevel) {
      }
    },
    setCurrentComponent: (state, action: PayloadAction<number | null>) => {
      state.currentComponent = action.payload
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload
      // If opening sidebar, close edit modal
      if (!action.payload) {
        state.editModalOpen = false
      }
    },
    setEditModalOpen: (state, action: PayloadAction<boolean>) => {
      state.editModalOpen = action.payload
      // If opening edit modal, collapse sidebar
      if (action.payload) {
        state.sidebarCollapsed = true
      }
    },
    setEditMode: (state, action: PayloadAction<boolean>) => {
      state.editMode = action.payload
      // When entering edit mode, reset preview device to desktop
      if (action.payload) {
        state.previewDevice = 'desktop'
      }
      // When leaving edit mode, collapse sidebar and close modals/toolbars
      if (!action.payload) {
        state.sidebarCollapsed = true
        state.editModalOpen = false
        state.currentTextPath = null
        state.currentStylePath = null
        state.currentComponent = null
        state.currentComponentLevel = false
      }
    },
    setPreviewDevice: (state, action: PayloadAction<'desktop' | 'tablet' | 'mobile'>) => {
      state.previewDevice = action.payload
    },
    duplicateComponent: (state, action: PayloadAction<{ pageIndex: number; componentIndex: number }>) => {
      const { pageIndex, componentIndex } = action.payload
      if (state.pages[pageIndex] && state.pages[pageIndex].components[componentIndex]) {
        const componentToDuplicate = state.pages[pageIndex].components[componentIndex]
        const duplicatedComponent = {
          ...componentToDuplicate,
          id: Date.now(), // Generate new ID
          order_index: componentIndex + 1
        }
        
        // Insert the duplicated component right after the original
        state.pages[pageIndex].components.splice(componentIndex + 1, 0, duplicatedComponent)
        
        // Update order_index for all components to maintain proper sequence
        state.pages[pageIndex].components = state.pages[pageIndex].components.map((comp, index) => ({
          ...comp,
          order_index: index
        }))
      }
    },
    deleteComponent: (state, action: PayloadAction<{ pageIndex: number; componentIndex: number }>) => {
      const { pageIndex, componentIndex } = action.payload
      if (state.pages[pageIndex] && state.pages[pageIndex].components[componentIndex]) {
        // Remove the component at the specified index
        state.pages[pageIndex].components.splice(componentIndex, 1)
        
        // Update order_index for all remaining components to maintain proper sequence
        state.pages[pageIndex].components = state.pages[pageIndex].components.map((comp, index) => ({
          ...comp,
          order_index: index
        }))
        
        // Handle currentComponent state cleanup
        if (state.currentComponent === componentIndex) {
          state.currentComponent = null
        } else if (state.currentComponent !== null && state.currentComponent > componentIndex) {
          // Adjust currentComponent index since components after deleted one shifted down
          state.currentComponent = state.currentComponent - 1
        }
      }
    },
    updateProjectFontStyle: (state, action: PayloadAction<string>) => {
      if (state.project) {
        state.project.font_style = action.payload
      }
    },
    setImageSelector: (state, action: PayloadAction<{ isOpen: boolean; imagePath?: string | null; componentIndex?: number | null }>) => {
      state.imageSelector.isOpen = action.payload.isOpen
      if (action.payload.imagePath !== undefined) {
        state.imageSelector.imagePath = action.payload.imagePath
      }
      if (action.payload.componentIndex !== undefined) {
        state.imageSelector.componentIndex = action.payload.componentIndex
      }
    },
    setUploadMediaSelector: (state, action: PayloadAction<{ isOpen: boolean; imagePath?: string | null; componentIndex?: number | null }>) => {
      state.uploadMediaSelector.isOpen = action.payload.isOpen
      if (action.payload.imagePath !== undefined) {
        state.uploadMediaSelector.imagePath = action.payload.imagePath
      }
      if (action.payload.componentIndex !== undefined) {
        state.uploadMediaSelector.componentIndex = action.payload.componentIndex
      }
    },
    setImageSourceChoice: (state, action: PayloadAction<{ isOpen: boolean; imagePath?: string | null; componentIndex?: number | null }>) => {
      state.imageSourceChoice.isOpen = action.payload.isOpen
      if (action.payload.imagePath !== undefined) {
        state.imageSourceChoice.imagePath = action.payload.imagePath
      }
      if (action.payload.componentIndex !== undefined) {
        state.imageSourceChoice.componentIndex = action.payload.componentIndex
      }
    },
    setActionSetup: (state, action: PayloadAction<{ isOpen: boolean; elementPath?: string | null; componentIndex?: number | null }>) => {
      state.actionSetup.isOpen = action.payload.isOpen
      if (action.payload.elementPath !== undefined) {
        state.actionSetup.elementPath = action.payload.elementPath
      }
      if (action.payload.componentIndex !== undefined) {
        state.actionSetup.componentIndex = action.payload.componentIndex
      }
    },
    setSelectedPaletteIndex: (state, action: PayloadAction<number>) => {
      state.selectedPaletteIndex = action.payload;
    },
    setIconPicker: (state, action: PayloadAction<{ isOpen: boolean; iconPath?: string | null; componentIndex?: number | null }>) => {
      state.iconPicker.isOpen = action.payload.isOpen
      if (action.payload.iconPath !== undefined) {
        state.iconPicker.iconPath = action.payload.iconPath
      }
      if (action.payload.componentIndex !== undefined) {
        state.iconPicker.componentIndex = action.payload.componentIndex
      }
    },
    setSiteSettingsModal: (state, action: PayloadAction<{ isOpen: boolean }>) => {
      state.siteSettingsModal.isOpen = action.payload.isOpen
    },
    updateProjectSettings: (state, action: PayloadAction<any>) => {
      if (state.project) {
        state.project = { ...state.project, ...action.payload }
      }
    },
    resetBuilder: (state) => {
      state.project = {} as Project
      state.pages = []
      state.currentPage = null
      state.loading = false
      state.error = null
      state.sidebarCollapsed = false
    }
  }
})

export const { setProject, setPages, updateSharedComponent, setCurrentPage, setCurrentElement, setCurrentComponent, setLoading, setError, setSidebarCollapsed, setEditModalOpen, duplicateComponent, deleteComponent, updateProjectFontStyle, setImageSelector, setUploadMediaSelector, setImageSourceChoice, setActionSetup, resetBuilder, setSelectedPaletteIndex, setIconPicker, setEditMode, setPreviewDevice, setSiteSettingsModal, updateProjectSettings } = builderSlice.actions

export default builderSlice.reducer

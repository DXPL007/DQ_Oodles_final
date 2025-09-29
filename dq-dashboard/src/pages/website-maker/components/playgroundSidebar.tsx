import { useState } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { setCurrentPage, setPages, updateSharedComponent, setSidebarCollapsed, duplicateComponent, deleteComponent, updateProjectFontStyle, setCurrentElement, setActionSetup, setSelectedPaletteIndex, setSiteSettingsModal, updateProjectSettings } from '@/redux/slices/builder.slice';
import {
  FileText,
  Type,
  Palette,
  Star,
  Calendar,
  Share2,
  Puzzle,
  Settings,
  ChevronRight,
  ChevronDown,
  Plus,
  Edit,
  Trash2,
  Copy,
  Eye,
  Download,
  Upload,
  Link,
  Users,
  Globe,
  Lock,
  Zap,
  MousePointer,
  ExternalLink,
  Code,
  Image,
  Layout,
  Layers,
  Grid,
  Sliders,
  Paintbrush,
  Droplet,
  Square,
  Circle,
  Sun,
  Moon,
  Smartphone,
  Monitor,
  Tablet,
  Clock,
  MoreVertical,
  GripVertical,
  BarChart3,
  MessageCircle
} from "lucide-react";
import { v4 as uuidv4 } from 'uuid';
import { Page } from '@/utils/types';
import { COLOR_PALETTES } from '../constants/colorPalettes';

interface SubMenuItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  description?: string;
  color?: string;
  onClick?: () => void;
  isActive?: boolean;
  pageIndex?: number; // For page-specific actions
  componentIndex?: number; // For component-specific actions
}

interface SidebarItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
  subItems?: SubMenuItem[];
  onClick?: () => void;
}

// Helper function to update component data (shared or regular)
const updateComponentDataInSidebar = (
  dispatch: any, 
  pages: any[], 
  currentPage: number, 
  componentIndex: number, 
  updateFn: (component: any) => void
) => {
  if (!pages[currentPage] || !pages[currentPage].components[componentIndex]) return
  
  const component = pages[currentPage].components[componentIndex]
  const componentName = component.component?.name
  
  // Check if this is a shared component (navbar or footer)
  const isSharedComponent = componentName === 'Navbar' || componentName === 'navbar_section' || 
                          componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section'
  
  if (isSharedComponent) {
    console.log(`SIDEBAR: Updating shared component ${componentName} (ID: ${component.component_id})`)
    // Create updated data for shared component
    const updatedComponent = JSON.parse(JSON.stringify(component))
    updateFn(updatedComponent)
    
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

const getActionsOverview = (pages: any[], currentPage: number | null, dispatch: any) => {
  const actions: any[] = []
  
  if (currentPage !== null && pages[currentPage]) {
    const currentPageData = pages[currentPage]
    currentPageData.components.forEach((component: any, componentIndex: number) => {
      const componentName = component.component?.name || 'Unknown'
      
      // Check for single button action
      if (component.data.buttonAction) {
        actions.push({
          componentName,
          componentIndex,
          actionType: 'Button',
          actionPath: 'buttonAction',
          action: component.data.buttonAction
        })
      }

      // Check for single ctaButton action (Navbar component)
      if (component.data.ctaButton && component.data.ctaButton.action) {
        actions.push({
          componentName,
          componentIndex,
          actionType: 'CTA Button',
          actionPath: 'ctaButton.action',
          action: component.data.ctaButton.action,
          buttonText: component.data.ctaButton.value || 'Unnamed CTA Button'
        })
      }

      // Check for navItems actions (Navbar component)
      if (component.data.navItems && Array.isArray(component.data.navItems)) {
        component.data.navItems.forEach((navItem: any, navIndex: number) => {
          if (navItem.action) {
            actions.push({
              componentName,
              componentIndex,
              actionType: `Nav Item ${navIndex + 1}`,
              actionPath: `navItems[${navIndex}].action`,
              action: navItem.action,
              buttonText: navItem.value || 'Unnamed Nav Item'
            })
          }
        })
      }
      
      // Check for ctaButtons array actions (Hero component)
      if (component.data.ctaButtons && Array.isArray(component.data.ctaButtons)) {
        component.data.ctaButtons.forEach((button: any, buttonIndex: number) => {
          if (button.action) {
            actions.push({
              componentName,
              componentIndex,
              actionType: `CTA Button ${buttonIndex + 1}`,
              actionPath: `ctaButtons[${buttonIndex}].action`,
              action: button.action,
              buttonText: button.value || 'Unnamed CTA Button'
            })
          }
        })
      }

      // Check for button array actions (legacy)
      if (component.data.buttons && Array.isArray(component.data.buttons)) {
        component.data.buttons.forEach((button: any, buttonIndex: number) => {
          if (button.action) {
            actions.push({
              componentName,
              componentIndex,
              actionType: `Button ${buttonIndex + 1}`,
              actionPath: `buttons[${buttonIndex}].action`,
              action: button.action,
              buttonText: button.text?.value || 'Unnamed Button'
            })
          }
        })
      }

      // Check for social links actions (Footer component)
      if (component.data.socialLinks && Array.isArray(component.data.socialLinks)) {
        component.data.socialLinks.forEach((socialLink: any, linkIndex: number) => {
          if (socialLink.action) {
            actions.push({
              componentName,
              componentIndex,
              actionType: `Social Link ${linkIndex + 1}`,
              actionPath: `socialLinks[${linkIndex}].action`,
              action: socialLink.action,
              buttonText: socialLink.platform || 'Social Media Link'
            })
          }
        })
      }
    })
  }
  
  return actions
}

const getActionIcon = (actionType: string) => {
  switch (actionType) {
    case 'scroll_to_component': return MousePointer
    case 'navigate_to_page': return Link
    case 'open_url': return ExternalLink
    case 'custom': return Settings
    default: return Link
  }
}


const getStaticSidebarItems = (openStockImages: () => void, openUploadMedia: () => void, handleFontChange: (fontStyle: string) => void, currentFontStyle: string, handleBorderRadiusChange: (radiusStyle: string) => void, currentBorderRadius: string, pages: any[], currentPage: number | null, dispatch: any, openSiteSettings: () => void): SidebarItem[] => [
  
  // {
  //   icon: Image,
  //   label: "Images",
  //   subItems: [
  //     { icon: Image, label: "Stock Images", description: "Browse stock photos", onClick: openStockImages },
  //     { icon: Upload, label: "Upload Media", description: "Upload your own images", onClick: openUploadMedia },
  //     { icon: Link, label: "Image URL", description: "Add image from URL" },
  //   ]
  // },
  {
    icon: Type,
    label: "Fonts",
    subItems: [
      { 
        icon: Type, 
        label: "Minimalistic", 
        description: "Inter - Clean & Modern",
        onClick: () => handleFontChange('minimalistic'),
        isActive: currentFontStyle === 'minimalistic'
      },
      { 
        icon: Type, 
        label: "Elegant", 
        description: "Playfair Display - Sophisticated Serif",
        onClick: () => handleFontChange('elegant'),
        isActive: currentFontStyle === 'elegant'
      },
      { 
        icon: Type, 
        label: "Bold", 
        description: "Montserrat - Strong & Impactful",
        onClick: () => handleFontChange('bold'),
        isActive: currentFontStyle === 'bold'
      },
      { 
        icon: Type, 
        label: "Luxury", 
        description: "Crimson Text - Premium Serif",
        onClick: () => handleFontChange('luxury'),
        isActive: currentFontStyle === 'luxury'
      },
      { 
        icon: Type, 
        label: "Tech", 
        description: "JetBrains Mono - Technical & Modern",
        onClick: () => handleFontChange('tech'),
        isActive: currentFontStyle === 'tech'
      },
      { 
        icon: Type, 
        label: "Creative", 
        description: "Poppins - Friendly & Rounded",
        onClick: () => handleFontChange('creative'),
        isActive: currentFontStyle === 'creative'
      },
      { 
        icon: Type, 
        label: "Professional", 
        description: "Roboto - Corporate & Clean",
        onClick: () => handleFontChange('professional'),
        isActive: currentFontStyle === 'professional'
      },
      { 
        icon: Type, 
        label: "Artistic", 
        description: "Dancing Script - Handwritten Style",
        onClick: () => handleFontChange('artistic'),
        isActive: currentFontStyle === 'artistic'
      },
      { 
        icon: Type, 
        label: "Editorial", 
        description: "Merriweather - Reading Optimized",
        onClick: () => handleFontChange('editorial'),
        isActive: currentFontStyle === 'editorial'
      },
      { 
        icon: Type, 
        label: "Display", 
        description: "Oswald - Bold Headlines",
        onClick: () => handleFontChange('display'),
        isActive: currentFontStyle === 'display'
      },
      { 
        icon: Type, 
        label: "Vintage", 
        description: "Abril Fatface - Retro & Bold",
        onClick: () => handleFontChange('vintage'),
        isActive: currentFontStyle === 'vintage'
      },
      { 
        icon: Type, 
        label: "Modern", 
        description: "Work Sans - Contemporary Clean",
        onClick: () => handleFontChange('modern'),
        isActive: currentFontStyle === 'modern'
      },
      { 
        icon: Type, 
        label: "Casual", 
        description: "Nunito - Friendly & Rounded",
        onClick: () => handleFontChange('casual'),
        isActive: currentFontStyle === 'casual'
      },
      { 
        icon: Type, 
        label: "Corporate", 
        description: "Source Sans Pro - Business Standard",
        onClick: () => handleFontChange('corporate'),
        isActive: currentFontStyle === 'corporate'
      },
      { 
        icon: Type, 
        label: "Geometric", 
        description: "Raleway - Geometric Sans",
        onClick: () => handleFontChange('geometric'),
        isActive: currentFontStyle === 'geometric'
      },
      { 
        icon: Type, 
        label: "Handwritten", 
        description: "Kalam - Natural Handwriting",
        onClick: () => handleFontChange('handwritten'),
        isActive: currentFontStyle === 'handwritten'
      },
      { 
        icon: Type, 
        label: "Condensed", 
        description: "Fjalla One - Narrow & Strong",
        onClick: () => handleFontChange('condensed'),
        isActive: currentFontStyle === 'condensed'
      },
      { 
        icon: Type, 
        label: "Serif Classic", 
        description: "Libre Baskerville - Traditional",
        onClick: () => handleFontChange('serif-classic'),
        isActive: currentFontStyle === 'serif-classic'
      },
      { 
        icon: Type, 
        label: "Futuristic", 
        description: "Orbitron - Sci-Fi & Tech",
        onClick: () => handleFontChange('futuristic'),
        isActive: currentFontStyle === 'futuristic'
      },
      { 
        icon: Type, 
        label: "Playful", 
        description: "Quicksand - Light & Fun",
        onClick: () => handleFontChange('playful'),
        isActive: currentFontStyle === 'playful'
      },
    ]
  },
  {
    icon: Paintbrush,
    label: "Style",
    subItems: [
      { 
        icon: Square, 
        label: "Square", 
        description: "Sharp corners - Modern look",
        onClick: () => handleBorderRadiusChange('square'),
        isActive: currentBorderRadius === 'square'
      },
      { 
        icon: Circle, 
        label: "Semi-Rounded", 
        description: "Slightly rounded - Balanced",
        onClick: () => handleBorderRadiusChange('semi-rounded'),
        isActive: currentBorderRadius === 'semi-rounded'
      },
      { 
        icon: Circle, 
        label: "Rounded", 
        description: "Fully rounded - Friendly",
        onClick: () => handleBorderRadiusChange('rounded'),
        isActive: currentBorderRadius === 'rounded'
      },
    ]
  },
  {
    icon: Palette,
    label: "Colors",
    subItems: [
      {
        icon: Palette,
        label: "Choose Palette",
        description: "Select a color palette for your site",
        onClick: () => {},
        isActive: true
      },
      // No color subItems here, handled in custom UI below
    ]
  },
  {
    icon: Link,
    label: "Actions",
    subItems: getActionsOverview(pages, currentPage, dispatch).map(actionInfo => ({
      icon: getActionIcon(actionInfo.action.type),
      label: actionInfo.action.name || 'Unnamed Action',
      description: `${actionInfo.componentName} - ${actionInfo.actionType}: ${actionInfo.action.type} to ${actionInfo.action.target}`,
      onClick: () => {
        dispatch(setActionSetup({
          isOpen: true,
          elementPath: actionInfo.actionPath,
          componentIndex: actionInfo.componentIndex
        }))
      }
    }))
  },
  {
    icon: Settings,
    label: "Site Settings",
    onClick: openSiteSettings
  }
];

interface PlaygroundSidebarProps {
  onOpenStockImages?: () => void;
  onOpenUploadMedia?: () => void;
  onOpenAddComponent?: (pageIndex: number) => void;
  onOpenAddPage?: () => void;
}

export function PlaygroundSidebar({ onOpenStockImages, onOpenUploadMedia, onOpenAddComponent, onOpenAddPage }: PlaygroundSidebarProps) {
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>("Pages");
  const [activePageMenu, setActivePageMenu] = useState<number | null>(null);
  const [activeComponentMenu, setActiveComponentMenu] = useState<number | null>(null);
  const [draggedComponentIndex, setDraggedComponentIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [currentBorderRadius, setCurrentBorderRadius] = useState<string>('semi-rounded');

  // Get project ID from URL params
  const { id: projectId } = useParams();

  // Redux state and dispatch
  const dispatch = useAppDispatch();
  const { currentPage, pages, sidebarCollapsed, project, currentComponent, selectedPaletteIndex } = useAppSelector((state) => state.builder);

  // Handle site settings modal
  const handleOpenSiteSettings = () => {
    dispatch(setSiteSettingsModal({ isOpen: true }));
  };

  // Add handler to update border radius
  const handleBorderRadiusChange = (radiusStyle: string) => {
    setCurrentBorderRadius(radiusStyle);
    
    // Apply border radius to all buttons across all components
    const newPages = pages.map((page, pageIndex) => {
      const updatedComponents = page.components.map((component: any, componentIndex: number) => {
        const updatedComponent = JSON.parse(JSON.stringify(component));
        
        // Initialize extraStyles if it doesn't exist
        if (!updatedComponent.data.extraStyles) {
          updatedComponent.data.extraStyles = {
            colors: { primary: "#000", secondary: "#fff", background: "#ffffff", foreground: "#000000" },
            extraColors: {},
            fonts: { primary: "Arial, sans-serif", secondary: "Georgia, serif" },
            borderRadius: radiusStyle
          }
        } else {
          updatedComponent.data.extraStyles.borderRadius = radiusStyle;
        }
        
        return updatedComponent;
      });
      
      return {
        ...page,
        components: updatedComponents
      };
    });
    
    dispatch(setPages(newPages));
  };
  

  // Fetch project data with pages
  // const { data: result, isLoading, error } = useGetProjectWithPagesQuery(projectId ?? '');

  // Mutation hooks
  // Remove deletePage mutation hook
  // Remove handleDeletePage function implementation
  // In the UI, set the delete button's onClick to a no-op or placeholder alert

  const toggleSubmenu = (label: string) => {
    setActiveSubmenu(activeSubmenu === label ? null : label);
  };

  const togglePageMenu = (pageIndex: number, event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent page selection when clicking menu
    setActivePageMenu(activePageMenu === pageIndex ? null : pageIndex);
  };

  const toggleComponentMenu = (componentIndex: number, event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent component selection when clicking menu
    setActiveComponentMenu(activeComponentMenu === componentIndex ? null : componentIndex);
  };



  const handleOpenStockImages = () => {
    onOpenStockImages?.();
  };

  const handleOpenUploadMedia = () => {
    onOpenUploadMedia?.();
  };

  // Handle font style change
  const handleFontChange = (fontStyle: string) => {
    dispatch(updateProjectFontStyle(fontStyle));
  };

  // Handle duplicate page functionality
  const handleDuplicatePage = (pageIndex: number) => {
    if (!projectId) {
      alert('Error: Project ID not found');
      return;
    }

    const pageToDuplicate = pages[pageIndex];
    if (!pageToDuplicate) {
      alert('Error: Page not found');
      return;
    }

    // Create a duplicate page with a new ID and modified name
    const originalName = pageToDuplicate.name;
    const duplicateName = `${originalName}-copy`;
    const cleanName = duplicateName.toLowerCase().replace(/\s+/g, '-');

    const duplicatedPage: Page = {
      ...pageToDuplicate,
      id: uuidv4(),
      name: cleanName,
      path: `/${cleanName}`,
    };

    const updatedPages = [...pages, duplicatedPage];
    dispatch(setPages(updatedPages));
    dispatch(setCurrentPage(updatedPages.length - 1));
    setActivePageMenu(null); // Close the dropdown menu
    alert(`Page "${originalName}" duplicated successfully!`);
  };

  // Handle delete page functionality
  const handleDeletePage = (pageIndex: number) => {
    if (!pages || pages.length <= 1) {
      alert('Error: Cannot delete the last page. At least one page must remain.');
      return;
    }

    const pageToDelete = pages[pageIndex];
    if (!pageToDelete) {
      alert('Error: Page not found');
      return;
    }

    // Confirm deletion
    if (!confirm(`Are you sure you want to delete "${pageToDelete.name}"? This action cannot be undone.`)) {
      return;
    }

    const updatedPages = pages.filter((_, index) => index !== pageIndex);
    dispatch(setPages(updatedPages));

    // Adjust current page index if necessary
    let newCurrentPage = currentPage ?? 0;
    if (pageIndex <= newCurrentPage && newCurrentPage > 0) {
      newCurrentPage = newCurrentPage - 1;
    } else if (pageIndex < newCurrentPage) {
      newCurrentPage = newCurrentPage - 1;
    }

    dispatch(setCurrentPage(newCurrentPage));
    setActivePageMenu(null); // Close the dropdown menu
    alert(`Page "${pageToDelete.name}" deleted successfully!`);
  };

  // Handle edit page functionality (placeholder for now)
  const handleEditPage = () => {
    alert('Edit Page: This feature is not implemented.');
  };

  // Handle duplicate component functionality
  const handleDuplicateComponent = (componentIndex: number) => {
    if (currentPage === null) {
      alert('Error: No page selected');
      return;
    }

    const currentPageData = pages[currentPage];
    if (!currentPageData || !currentPageData.components[componentIndex]) {
      alert('Error: Component not found');
      return;
    }

    const componentToDuplicate = currentPageData.components[componentIndex];
    dispatch(duplicateComponent({ pageIndex: currentPage, componentIndex }));
    setActiveComponentMenu(null); // Close the dropdown menu
    alert(`Component "${componentToDuplicate.component?.name || 'Component'}" duplicated successfully!`);
  };

  // Handle delete component functionality
  const handleDeleteComponent = (componentIndex: number) => {
    if (currentPage === null) {
      alert('Error: No page selected');
      return;
    }

    const currentPageData = pages[currentPage];
    if (!currentPageData || !currentPageData.components[componentIndex]) {
      alert('Error: Component not found');
      return;
    }

    if (currentPageData.components.length <= 1) {
      alert('Error: Cannot delete the last component. At least one component must remain.');
      return;
    }

    const componentToDelete = currentPageData.components[componentIndex];
    const componentName = componentToDelete.component?.name || 'Component';

    // Confirm deletion
    if (!confirm(`Are you sure you want to delete "${componentName}"? This action cannot be undone.`)) {
      return;
    }

    dispatch(deleteComponent({ pageIndex: currentPage, componentIndex }));
    setActiveComponentMenu(null); // Close the dropdown menu
    alert(`Component "${componentName}" deleted successfully!`);
  };

  // Handle drag and drop for component reordering
  const handleDragStart = (e: React.DragEvent, componentIndex: number) => {
    setDraggedComponentIndex(componentIndex);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', ''); // Required for Firefox
  };

  const handleDragOver = (e: React.DragEvent, componentIndex: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverIndex(componentIndex);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    
    if (draggedComponentIndex === null || currentPage === null) return;
    if (draggedComponentIndex === dropIndex) return; // Same position
    
    // Create a copy of pages to modify
    const updatedPages = [...pages];
    const currentPageData = updatedPages[currentPage];
    
    if (currentPageData && currentPageData.components) {
      // Create a copy of components array
      const components = [...currentPageData.components];
      
      // Move the component from draggedComponentIndex to dropIndex
      const [movedComponent] = components.splice(draggedComponentIndex, 1);
      components.splice(dropIndex, 0, movedComponent);
      
      // Create new component objects with updated order_index
      const reorderedComponents = components.map((component, index) => ({
        ...component,
        order_index: index
      }));
      
      // Update the page with reordered components
      updatedPages[currentPage] = {
        ...currentPageData,
        components: reorderedComponents
      };
      
      // Update Redux state with the new pages array
      dispatch(setPages(updatedPages));
    }
    
    // Reset drag state
    setDraggedComponentIndex(null);
    setDragOverIndex(null);
    
    console.log(`Component moved from position ${draggedComponentIndex} to ${dropIndex}`);
  };

  const handleDragEnd = () => {
    setDraggedComponentIndex(null);
    setDragOverIndex(null);
  };

  // Handle page click with detailed AWS logging
  const handlePageClick = (pageIndex: number) => {
    const selectedPage = pages?.[pageIndex];

    dispatch(setCurrentPage(pageIndex));
    
    // Update URL to match the selected page
    if (selectedPage) {
      const pageSlug = selectedPage.slug || selectedPage.name?.toLowerCase().replace(/\s+/g, '-') || `page-${pageIndex}`;
      const newUrl = `${window.location.pathname}#${pageSlug}`;
      window.history.pushState({}, '', newUrl);
    }
  };

  // Create dynamic pages submenu items from API data
  const getPagesSubItems = (): SubMenuItem[] => {
    const items: SubMenuItem[] = [];

    // Add "Add New Page" button first
    items.push({
      icon: Plus,
      label: "Add New Page",
      description: "Create a new page",
      onClick: () => onOpenAddPage?.(),
      isActive: false,
    });

    // if (isLoading) {
    //   items.push({ icon: Clock, label: "Loading pages...", description: "Fetching project data" });
    //   return items;
    // }

    // if (error) {
    //   items.push({ icon: Trash2, label: "Error loading pages", description: "Failed to fetch project data" });
    //   return items;
    // }

    if (!pages) return items;

    // Add existing pages
    const pageItems = pages.map((page: any, index: number) => ({
      icon: FileText,
      label: page.name,
      description: `Path: ${page.path}`,
      onClick: () => handlePageClick(index),
      isActive: currentPage === index,
      pageIndex: index, // Add page index for menu handling
    }));

    return [...items, ...pageItems];
  };

  // Create components submenu items for current page
  const getComponentsSubItems = (): SubMenuItem[] => {
    const subItems: SubMenuItem[] = [];
    // Add placeholder 'Add New Component' at the top
    subItems.push({
      icon: Plus,
      label: 'Add New Component',
      description: 'Insert a new section/component',
      onClick: () => {
        if (currentPage !== null) {
          onOpenAddComponent?.(currentPage);
        }
      },
      isActive: false
    });
    if (currentPage === null || !pages[currentPage]) return subItems;
    const currentPageData = pages[currentPage];
    const components = currentPageData.components || [];
    if (components.length === 0) {
      subItems.push({
        icon: Layers,
        label: "No components",
        description: "This page has no components yet"
      });
      return subItems;
    }
    // Sort components by order_index to match playground display order
    const sortedComponents = [...components].sort((a, b) => a.order_index - b.order_index);
    sortedComponents.forEach((component, index) => {
      // Find the original index in the unsorted array for operations
      const originalIndex = components.findIndex(c => c.id === component.id);
      subItems.push({
        icon: Puzzle,
        label: component.component?.name || `Component ${index + 1}`,
        onClick: () => {
          dispatch(setCurrentElement({ 
            currentTextPath: null, 
            currentStylePath: null, 
            currentComponent: originalIndex,
            currentComponentLevel: true 
          }));
        },
        componentIndex: originalIndex // Use original index for operations
      });
    });
    return subItems;
  };



  // Create sidebar items with dynamic pages and components
  const sidebarItems: SidebarItem[] = [
    {
      icon: FileText,
      label: "Pages",
      active: true,
      subItems: getPagesSubItems()
    },
    {
      icon: Layers,
      label: "Components",
      active: false,
      subItems: getComponentsSubItems()
    },
    ...getStaticSidebarItems(handleOpenStockImages, handleOpenUploadMedia, handleFontChange, project?.font_style || 'minimalistic', handleBorderRadiusChange, currentBorderRadius, pages, currentPage, dispatch, handleOpenSiteSettings)
  ];


  // Add handler to update component color
  const handlePaletteColorClick = (color: string, colorType: 'primary' | 'secondary' | 'background' | 'foreground') => {
    if (currentPage === null || currentComponent === null) return;
    const newPages = [...pages];
    const currentPageData = newPages[currentPage];
    const sortedComponents = currentPageData.components ? [...currentPageData.components].sort((a, b) => a.order_index - b.order_index) : [];
    const component = sortedComponents[currentComponent];
    if (!component) return;
    // Find the original index
    const originalIndex = currentPageData.components.findIndex(comp => comp.id === component.id);
    if (originalIndex === -1) return;
    const updatedComponent = JSON.parse(JSON.stringify(currentPageData.components[originalIndex]));
    if (!updatedComponent.data.extraStyles) {
      updatedComponent.data.extraStyles = {
        colors: { primary: "#000", secondary: "#fff", background: "#ffffff", foreground: "#000000" },
        extraColors: {},
        fonts: { primary: "Arial, sans-serif", secondary: "Georgia, serif" }
      }
    }
    updatedComponent.data.extraStyles.colors[colorType] = color;
    const updatedComponents = [...currentPageData.components];
    updatedComponents[originalIndex] = updatedComponent;
    newPages[currentPage] = { ...currentPageData, components: updatedComponents };
    dispatch(setPages(newPages));
  };

  return (
    <div
      className={`h-[calc(100vh-4rem)] h-full overflow-hidden overflow-y-auto bg-white/95 backdrop-blur-xl border-r border-slate-200/60 shadow-xl transition-all duration-300 ${sidebarCollapsed ? 'w-16' : 'w-80'
        }`}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-200/60">
        <div className="flex items-center justify-between">
          <button
            onClick={() => dispatch(setSidebarCollapsed(!sidebarCollapsed))}
            className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${sidebarCollapsed ? 'rotate-0' : 'rotate-180'}`} />
          </button>
        </div>
      </div>
      {/* Navigation */}
      <div
        className="flex-1 overflow-y-auto relative scrollbar-hidden"
        style={{ minHeight: 0 }} // allow flexbox to shrink for overflow
      >
        <div className="p-2" style={{ minHeight: 0 }}>
          {sidebarItems.map((item, index) => {
            const IconComponent = item.icon;
            const isSubmenuOpen = activeSubmenu === item.label;
            const hasSubItems = item.subItems && item.subItems.length > 0;
            return (
              <div key={index} className="mb-1">
                {/* Main Item */}
                <div
                  className={`group relative flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-300 ${item.active
                      ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  onClick={() => {
                    // Auto-expand sidebar if collapsed
                    if (sidebarCollapsed) {
                      dispatch(setSidebarCollapsed(false));
                    }
                    
                    // Toggle submenu if has sub items, or execute onClick if no sub items
                    if (hasSubItems) {
                      toggleSubmenu(item.label);
                    } else if (item.onClick) {
                      item.onClick();
                    }
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`transition-all duration-300 ${item.active ? 'scale-110' : 'group-hover:scale-105'}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    {!sidebarCollapsed && (
                      <div className="transition-all duration-300">
                        <span className="font-medium">{item.label}</span>
                      </div>
                    )}
                  </div>
                  {!sidebarCollapsed && hasSubItems && (
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isSubmenuOpen ? 'rotate-180' : ''}`} />
                  )}

                </div>
                {/* Submenu */}
                {!sidebarCollapsed && hasSubItems && (
                  <div className={`overflow-hidden transition-all duration-300 ${isSubmenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className={`ml-4 mt-2 space-y-1 ${item.label === "Fonts" ? 'max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100' : ''}`}>
                      {/* Custom palette selector UI for Colors tab */}
                      {item.label === "Colors" && (
                        <div className="flex flex-col gap-4 p-2 max-h-80 overflow-y-auto">
                          <div className="grid grid-cols-2 gap-4">
                            {COLOR_PALETTES.map((palette, idx) => (
                              <button
                                key={palette.name}
                                className={`flex flex-col items-center border rounded-lg p-2 transition-all w-full ${selectedPaletteIndex === idx ? "border-blue-500" : "border-gray-200"}`}
                                onClick={() => {
                                  console.log('SIDEBAR: Palette clicked, index:', idx, 'palette:', palette.name);
                                  console.log('SIDEBAR: Current selectedPaletteIndex before update:', selectedPaletteIndex);
                                  dispatch(setSelectedPaletteIndex(idx));
                                  console.log('SIDEBAR: setSelectedPaletteIndex dispatched with:', idx);
                                }}
                              >
                                <div className="flex gap-1 mb-1">
                                  {palette.colors.map((color) => (
                                    <span key={color} className="w-5 h-5 rounded-full border border-gray-200" style={{ background: color }} />
                                  ))}
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="text-xs">{palette.name}</span>
                                  {palette.isDark && (
                                    <Moon className="w-3 h-3 text-gray-600" />
                                  )}
                                  {!palette.isDark && (
                                    <Sun className="w-3 h-3 text-yellow-500" />
                                  )}
                                </div>
                              </button>
                            ))}
                          </div>
                          {/* <div className="flex flex-col gap-2 mt-2">
                            {['background'].map((type, i) => (
                              <div key={type} className="flex items-center gap-2">
                                <span className="w-6 text-xs capitalize">{type}</span>
                                {COLOR_PALETTES[selectedPaletteIndex].colors.map((color) => (
                                  <button
                                    key={color}
                                    className="w-8 h-8 rounded-full border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    style={{ background: color }}
                                    onClick={() => handlePaletteColorClick(color, type as any)}
                                  />
                                ))}
                              </div>
                            ))}
                          </div> */}
                        </div>
                      )}
                      {/* Render the rest of the subItems as before */}
                      {item.subItems?.map((subItem, subIndex) => {
                        if (item.label === "Colors" && subItem.label === "Choose Palette") return null;
                        const SubIconComponent = subItem.icon;
                        const isPage = subItem.pageIndex !== undefined;
                        const isComponent = subItem.componentIndex !== undefined;
                        const isAddNewPage = subItem.label === "Add New Page";
                        const currentPageData = currentPage !== null ? pages[currentPage] : null;
                        const totalComponents = currentPageData?.components?.length || 0;
                        const isDragging = draggedComponentIndex === subItem.componentIndex;
                        const isDragOver = dragOverIndex === subItem.componentIndex;
                        
                        return (
                          <div
                            key={subIndex}
                            draggable={isComponent && !isAddNewPage}
                            onDragStart={isComponent ? (e) => handleDragStart(e, subItem.componentIndex!) : undefined}
                            onDragOver={isComponent ? (e) => handleDragOver(e, subItem.componentIndex!) : undefined}
                            onDragLeave={isComponent ? handleDragLeave : undefined}
                            onDrop={isComponent ? (e) => handleDrop(e, subItem.componentIndex!) : undefined}
                            onDragEnd={isComponent ? handleDragEnd : undefined}
                            className={`relative flex items-center space-x-3 p-2 rounded-lg transition-all duration-200 group ${
                              isDragging 
                                ? 'opacity-50 scale-95 bg-blue-100 border-2 border-dashed border-blue-300'
                                : isDragOver
                                  ? 'bg-blue-50 border-2 border-blue-300 scale-105'
                                  : subItem.isActive
                                    ? 'bg-blue-50 text-blue-600 border border-blue-200'
                                    : isAddNewPage
                                      ? 'text-green-600 hover:text-green-700 hover:bg-green-50 border border-green-200'
                                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                            } ${isComponent ? 'cursor-move' : 'cursor-pointer'}`}
                            onClick={!isDragging ? subItem.onClick : undefined}
                          >
                            <div className="flex items-center space-x-2">
                              {subItem.color ? (
                                <div className={`w-4 h-4 rounded-full ${subItem.color} group-hover:scale-110 transition-transform duration-200`}></div>
                              ) : (
                                <SubIconComponent className={`w-4 h-4 group-hover:scale-110 transition-transform duration-200 ${subItem.isActive ? 'text-blue-600' : isAddNewPage ? 'text-green-600' : ''
                                  }`} />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className={`text-sm font-medium ${subItem.isActive ? 'text-blue-600' : isAddNewPage ? 'text-green-600' : ''
                                }`}>
                                {subItem.label}
                              </div>
                              
                            </div>
                            {/* Active indicator */}
                            {subItem.isActive && (
                              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            )}
                            
                            {/* Drag handle for components */}
                            {isComponent && totalComponents > 1 && (
                              <div 
                                className="opacity-0 group-hover:opacity-100 transition-opacity cursor-move"
                                title="Drag to reorder"
                              >
                                <GripVertical className="w-4 h-4 text-slate-400 hover:text-slate-600" />
                              </div>
                            )}

                            {/* 3-dots menu for components */}
                            {isComponent && (
                              <div className="relative">
                                <button
                                  onClick={(e) => toggleComponentMenu(subItem.componentIndex!, e)}
                                  className="p-1 rounded hover:bg-slate-200 transition-colors opacity-0 group-hover:opacity-100"
                                >
                                  <MoreVertical className="w-3 h-3" />
                                </button>
                                {/* Dropdown menu */}
                                {activeComponentMenu === subItem.componentIndex && (
                                  <>
                                    {/* Backdrop */}
                                    <div
                                      className="fixed inset-0 z-10"
                                      onClick={() => setActiveComponentMenu(null)}
                                    ></div>
                                    {/* Menu content */}
                                    <div className="fixed right-4 mt-1 w-32 bg-white rounded-lg shadow-lg border border-slate-200 z-50">
                                      <button
                                        onClick={() => handleDuplicateComponent(subItem.componentIndex!)}
                                        className="w-full flex items-center space-x-2 p-2 text-left hover:bg-slate-50 transition-colors"
                                      >
                                        <Copy className="w-3 h-3" />
                                        <span className="text-xs">
                                          Duplicate
                                        </span>
                                      </button>
                                      <button
                                        onClick={() => handleDeleteComponent(subItem.componentIndex!)}
                                        className="w-full flex items-center space-x-2 p-2 text-left hover:bg-red-50 hover:text-red-600 rounded-b-lg transition-colors"
                                      >
                                        <Trash2 className="w-3 h-3" />
                                        <span className="text-xs">
                                          Delete
                                        </span>
                                      </button>
                                    </div>
                                  </>
                                )}
                              </div>
                            )}
                            
                            {/* 3-dots menu for pages (not for Add New Page) */}
                            {isPage && !isAddNewPage && (
                              <div className="relative">
                                <button
                                  onClick={(e) => togglePageMenu(subItem.pageIndex!, e)}
                                  className="p-1 rounded hover:bg-slate-200 transition-colors opacity-0 group-hover:opacity-100"
                                >
                                  <MoreVertical className="w-3 h-3" />
                                </button>
                                {/* Dropdown menu */}
                                {activePageMenu === subItem.pageIndex && (
                                  <>
                                    {/* Backdrop */}
                                    <div
                                      className="fixed inset-0 z-10"
                                      onClick={() => setActivePageMenu(null)}
                                    ></div>
                                    {/* Menu content */}
                                    <div className="fixed right-4 mt-1 w-32 bg-white rounded-lg shadow-lg border border-slate-200 z-50">
                                      <button
                                        onClick={handleEditPage}
                                        className="w-full flex items-center space-x-2 p-2 text-left hover:bg-slate-50 transition-colors"
                                      >
                                        <Edit className="w-3 h-3" />
                                        <span className="text-xs">Edit</span>
                                      </button>
                                      <button
                                        onClick={() => handleDuplicatePage(subItem.pageIndex!)}
                                        className="w-full flex items-center space-x-2 p-2 text-left hover:bg-slate-50 transition-colors"
                                      >
                                        <Copy className="w-3 h-3" />
                                        <span className="text-xs">
                                          Duplicate
                                        </span>
                                      </button>
                                      <button
                                        onClick={() => handleDeletePage(subItem.pageIndex!)}
                                        className="w-full flex items-center space-x-2 p-2 text-left hover:bg-red-50 hover:text-red-600 rounded-b-lg transition-colors"
                                      >
                                        <Trash2 className="w-3 h-3" />
                                        <span className="text-xs">
                                          Delete
                                        </span>
                                      </button>
                                    </div>
                                  </>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
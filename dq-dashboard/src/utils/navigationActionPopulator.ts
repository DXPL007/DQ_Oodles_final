/**
 * Navigation Action Populator Utility
 * Automatically populates navigation actions for navItems, quickLinks, and CTA buttons
 * based on the page structure when a website is generated
 */

import { ElementAction } from './actionHandler'

export interface Page {
  id: string
  name: string
  title?: string
  slug: string
  components?: any[]
  elements?: any[]
}

/**
 * Automatically populate navigation actions for all pages
 * This function adds action objects to navItems, quickLinks, and CTA buttons
 * based on the available pages in the website structure
 */
export function populateNavigationActions(pages: Page[]): Page[] {
  console.log('Populating navigation actions for pages:', pages.map(p => ({ id: p.id, name: p.name })))
  
  // Create page mapping for quick lookup with multiple variations
  const pageMap = pages.reduce((map, page, index) => {
    // Use multiple possible name fields
    const pageName = page.name || page.title || page.id
    console.log('Mapping page:', { index, id: page.id, name: page.name, title: page.title, slug: page.slug })
    
    map[page.id] = { index, page }
    map[pageName.toLowerCase()] = { index, page }
    
    // Add common variations for better matching
    const nameVariations = getPageNameVariations(pageName)
    console.log('Name variations for', pageName, ':', nameVariations)
    nameVariations.forEach(variation => {
      map[variation.toLowerCase()] = { index, page }
    })
    
    return map
  }, {} as Record<string, { index: number; page: Page }>)
  
  console.log('Final page map keys:', Object.keys(pageMap))
  
  console.log('Page map created:', Object.keys(pageMap))
  
  return pages.map(page => {
    // Handle both 'components' and 'elements' structures
    const pageComponents = page.components || page.elements || []
    
    return {
      ...page,
      components: pageComponents.map(component => {
        const componentName = component.component?.name || component.name
        
        if (componentName === 'Navbar') {
          console.log('=== PROCESSING NAVBAR COMPONENT ===')
          console.log('Original navItems structure:', JSON.stringify(component.data?.navItems, null, 2))
          console.log('NavItems count:', component.data?.navItems?.length)
          
          const processedNavItems = component.data?.navItems?.map((navItem: any) => {
            console.log('Processing navItem:', navItem.value, 'Original structure:', navItem)
            const processed = populateNavItemAction(navItem, pageMap)
            console.log('Processed navItem:', processed)
            return processed
          }) || []
          
          console.log('Final processed navItems:', JSON.stringify(processedNavItems, null, 2))
          
          return {
            ...component,
            data: {
              ...component.data,
              navItems: processedNavItems,
              ctaButton: component.data?.ctaButton ? 
                populateCTAButtonAction(component.data.ctaButton, pageMap) : 
                component.data?.ctaButton
            }
          }
        } else if (componentName === 'Footer') {
          console.log('Processing Footer component, quickLinks:', component.data?.quickLinks)
          return {
            ...component,
            data: {
              ...component.data,
              quickLinks: component.data?.quickLinks?.map((quickLink: any) => {
                console.log('Processing quickLink:', quickLink.value)
                return populateQuickLinkAction(quickLink, pageMap)
              }) || []
            }
          }
        }
        
        return component
      })
    }
  })
}

/**
 * Get common variations of page names for better matching
 */
function getPageNameVariations(pageName: string): string[] {
  const variations = [pageName]
  
  // Use more specific matching to avoid conflicts
  const lowerName = pageName.toLowerCase()
  
  // Common variations - order matters, more specific first
  if (lowerName === 'about us' || lowerName.includes('about us')) {
    variations.push('About', 'About Us')
  } else if (lowerName.includes('about')) {
    variations.push('About', 'About Us')
  }
  
  if (lowerName === 'contact us' || lowerName.includes('contact us')) {
    variations.push('Contact', 'Contact Us')
  } else if (lowerName.includes('contact')) {
    variations.push('Contact', 'Contact Us')
  }
  
  if (lowerName === 'services' || lowerName.includes('services')) {
    variations.push('Services', 'Service')
  } else if (lowerName.includes('service')) {
    variations.push('Services', 'Service')
  }
  
  if (lowerName === 'home' || lowerName === 'homepage') {
    variations.push('Home', 'Homepage')
  } else if (lowerName.includes('home')) {
    variations.push('Home', 'Homepage')
  }
  
  if (lowerName === 'projects' || lowerName.includes('our projects')) {
    variations.push('Projects', 'Project', 'Portfolio', 'Our Projects')
  } else if (lowerName.includes('project')) {
    variations.push('Projects', 'Project', 'Portfolio', 'Our Projects')
  }
  
  if (lowerName === 'team' || lowerName.includes('our team')) {
    variations.push('Team', 'Our Team')
  } else if (lowerName.includes('team')) {
    variations.push('Team', 'Our Team')
  }
  
  if (lowerName === 'blog' || lowerName === 'news') {
    variations.push('Blog', 'News', 'Articles')
  } else if (lowerName.includes('blog') || lowerName.includes('news')) {
    variations.push('Blog', 'News', 'Articles')
  }
  
  if (lowerName === 'careers' || lowerName.includes('careers')) {
    variations.push('Careers', 'Career', 'Jobs', 'Join Us')
  } else if (lowerName.includes('career')) {
    variations.push('Careers', 'Career', 'Jobs', 'Join Us')
  }
  
  if (lowerName === 'shop' || lowerName === 'store') {
    variations.push('Shop', 'Store', 'Products', 'Catalog')
  } else if (lowerName.includes('shop') || lowerName.includes('store')) {
    variations.push('Shop', 'Store', 'Products', 'Catalog')
  }
  
  if (lowerName === 'categories' || lowerName.includes('categories')) {
    variations.push('Categories', 'Category')
  } else if (lowerName.includes('category')) {
    variations.push('Categories', 'Category')
  }
  
  return variations
}

/**
 * Populate action for navigation items
 */
function populateNavItemAction(navItem: any, pageMap: Record<string, { index: number; page: Page }>): any {
  // Early return if navItem or navItem.value is undefined
  if (!navItem || !navItem.value) {
    console.warn("Invalid navItem:", navItem)
    return navItem
  }
  // Always update actions to ensure they have current page indices and IDs
  // This is important when pages are added/removed/reordered
  
  // Skip dropdown buttons and system items
  const skipItems = ['more', 'dropdown', 'menu', 'toggle']
  const itemValue = navItem.value?.toLowerCase() || ''
  if (skipItems.includes(itemValue)) {
    console.log('Skipping system item:', navItem.value)
    return navItem
  }
  
  // Determine target page based on navItem value
  const targetPageKey = navItem.value?.toLowerCase() || ""
  const targetPage = pageMap[targetPageKey]
  
  console.log('Looking for page with key:', targetPageKey, 'Found:', !!targetPage)
  
  if (targetPage) {
    const action = {
      ...navItem,
      action: {
        type: 'navigate_to_page',
        name: `Navigate to ${navItem.value}`,
        target: targetPage.index.toString(),
        pageId: targetPage.page.id,
        options: {
          smooth: true,
          offset: 0,
          newTab: false
        }
      }
    }
    console.log('Updated action for navItem:', navItem.value, action.action)
    return action
  }
  
  console.log('No matching page found for navItem:', navItem.value)
  return navItem
}

/**
 * Populate action for quick links
 */
function populateQuickLinkAction(quickLink: any, pageMap: Record<string, { index: number; page: Page }>): any {
  // Always update actions to ensure they have current page indices and IDs
  
  // Determine target page based on quickLink value
  const targetPageKey = quickLink.value.toLowerCase()
  const targetPage = pageMap[targetPageKey]
  
  if (targetPage) {
    return {
      ...quickLink,
      action: {
        type: 'navigate_to_page',
        name: `Navigate to ${quickLink.value}`,
        target: targetPage.index.toString(),
        pageId: targetPage.page.id,
        options: {
          smooth: true,
          offset: 0,
          newTab: false
        }
      }
    }
  }
  
  return quickLink
}

/**
 * Populate action for CTA buttons
 */
function populateCTAButtonAction(ctaButton: any, pageMap: Record<string, { index: number; page: Page }>): any {
  // Always update actions to ensure they have current page indices and IDs
  
  // Default CTA buttons to contact page if available
  const contactPage = pageMap['contact'] || pageMap['contact us']
  
  if (contactPage) {
    return {
      ...ctaButton,
      action: {
        type: 'navigate_to_page',
        name: 'Navigate to Contact',
        target: contactPage.index.toString(),
        pageId: contactPage.page.id,
        options: {
          smooth: true,
          offset: 0,
          newTab: false
        }
      }
    }
  }
  
  return ctaButton
}

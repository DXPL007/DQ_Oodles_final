import React, { useState } from 'react'

interface IconPickerProps {
  isOpen: boolean
  onClose: () => void
  onSelectIcon: (iconClass: string, iconType: string, iconLibrary: string) => void
  currentIcon?: string
}

// Popular Font Awesome icons organized by category
const ICON_CATEGORIES = {
  business: {
    name: 'Business',
    icons: [
      { class: 'fa-briefcase', library: 'fas', name: 'Briefcase' },
      { class: 'fa-chart-bar', library: 'fas', name: 'Chart Bar' },
      { class: 'fa-chart-line', library: 'fas', name: 'Chart Line' },
      { class: 'fa-chart-pie', library: 'fas', name: 'Chart Pie' },
      { class: 'fa-handshake', library: 'fas', name: 'Handshake' },
      { class: 'fa-trophy', library: 'fas', name: 'Trophy' },
      { class: 'fa-target', library: 'fas', name: 'Target' },
      { class: 'fa-bullseye', library: 'fas', name: 'Bullseye' },
      { class: 'fa-rocket', library: 'fas', name: 'Rocket' },
      { class: 'fa-lightbulb', library: 'fas', name: 'Lightbulb' },
      { class: 'fa-cogs', library: 'fas', name: 'Cogs' },
      { class: 'fa-users', library: 'fas', name: 'Users' }
    ]
  },
  technology: {
    name: 'Technology',
    icons: [
      { class: 'fa-laptop', library: 'fas', name: 'Laptop' },
      { class: 'fa-mobile-alt', library: 'fas', name: 'Mobile' },
      { class: 'fa-desktop', library: 'fas', name: 'Desktop' },
      { class: 'fa-server', library: 'fas', name: 'Server' },
      { class: 'fa-database', library: 'fas', name: 'Database' },
      { class: 'fa-cloud', library: 'fas', name: 'Cloud' },
      { class: 'fa-wifi', library: 'fas', name: 'WiFi' },
      { class: 'fa-code', library: 'fas', name: 'Code' },
      { class: 'fa-bug', library: 'fas', name: 'Bug' },
      { class: 'fa-microchip', library: 'fas', name: 'Microchip' },
      { class: 'fa-robot', library: 'fas', name: 'Robot' },
      { class: 'fa-bolt', library: 'fas', name: 'Bolt' }
    ]
  },
  communication: {
    name: 'Communication',
    icons: [
      { class: 'fa-envelope', library: 'fas', name: 'Envelope' },
      { class: 'fa-phone', library: 'fas', name: 'Phone' },
      { class: 'fa-comments', library: 'fas', name: 'Comments' },
      { class: 'fa-comment', library: 'fas', name: 'Comment' },
      { class: 'fa-bullhorn', library: 'fas', name: 'Bullhorn' },
      { class: 'fa-broadcast-tower', library: 'fas', name: 'Broadcast' },
      { class: 'fa-satellite', library: 'fas', name: 'Satellite' },
      { class: 'fa-rss', library: 'fas', name: 'RSS' },
      { class: 'fa-share-alt', library: 'fas', name: 'Share' },
      { class: 'fa-link', library: 'fas', name: 'Link' },
      { class: 'fa-at', library: 'fas', name: 'At Symbol' },
      { class: 'fa-hashtag', library: 'fas', name: 'Hashtag' }
    ]
  },
  general: {
    name: 'General',
    icons: [
      { class: 'fa-star', library: 'fas', name: 'Star' },
      { class: 'fa-heart', library: 'fas', name: 'Heart' },
      { class: 'fa-thumbs-up', library: 'fas', name: 'Thumbs Up' },
      { class: 'fa-check', library: 'fas', name: 'Check' },
      { class: 'fa-times', library: 'fas', name: 'Times' },
      { class: 'fa-plus', library: 'fas', name: 'Plus' },
      { class: 'fa-minus', library: 'fas', name: 'Minus' },
      { class: 'fa-arrow-right', library: 'fas', name: 'Arrow Right' },
      { class: 'fa-arrow-left', library: 'fas', name: 'Arrow Left' },
      { class: 'fa-arrow-up', library: 'fas', name: 'Arrow Up' },
      { class: 'fa-arrow-down', library: 'fas', name: 'Arrow Down' },
      { class: 'fa-home', library: 'fas', name: 'Home' }
    ]
  }
}

const IconPicker: React.FC<IconPickerProps> = ({ isOpen, onClose, onSelectIcon, currentIcon }) => {
  const [selectedCategory, setSelectedCategory] = useState('business')
  const [searchTerm, setSearchTerm] = useState('')

  if (!isOpen) return null

  const currentCategory = ICON_CATEGORIES[selectedCategory as keyof typeof ICON_CATEGORIES]
  
  // Filter icons based on search term
  const filteredIcons = currentCategory.icons.filter(icon =>
    icon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    icon.class.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleIconSelect = (icon: any) => {
    onSelectIcon(icon.class, 'fontawesome', icon.library)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Choose an Icon</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        {/* Search */}
        <div className="p-6 border-b">
          <div className="relative">
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              placeholder="Search icons..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex h-96">
          {/* Categories Sidebar */}
          <div className="w-48 border-r bg-gray-50 overflow-y-auto">
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Categories</h3>
              {Object.entries(ICON_CATEGORIES).map(([key, category]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                    selectedCategory === key
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Icons Grid */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="grid grid-cols-6 gap-4">
              {filteredIcons.map((icon) => (
                <button
                  key={icon.class}
                  onClick={() => handleIconSelect(icon)}
                  className={`flex flex-col items-center p-4 rounded-lg border-2 transition-all hover:border-blue-300 hover:bg-blue-50 ${
                    currentIcon === icon.class
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200'
                  }`}
                  title={icon.name}
                >
                  <i className={`${icon.library} ${icon.class} text-2xl text-gray-700 mb-2`}></i>
                  <span className="text-xs text-gray-600 text-center leading-tight">
                    {icon.name}
                  </span>
                </button>
              ))}
            </div>
            
            {filteredIcons.length === 0 && (
              <div className="text-center py-12">
                <i className="fas fa-search text-4xl text-gray-300 mb-4"></i>
                <p className="text-gray-500">No icons found matching "{searchTerm}"</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              Click an icon to select it
            </p>
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IconPicker
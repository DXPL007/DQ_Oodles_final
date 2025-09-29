import { useState } from 'react';
import { X, Puzzle } from 'lucide-react';
import { AVAILABLE_COMPONENTS } from '@/pages/website-maker/constants/availableComponents';

interface AddComponentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectComponent: (component: any) => void;
  isLoading?: boolean;
}

export function AddComponentModal({ isOpen, onClose, onSelectComponent, isLoading = false }: AddComponentModalProps) {
  const [search, setSearch] = useState('');

  const handleComponentSelect = (component: any) => {
    if (!isLoading) {
      onSelectComponent(component);
    }
  };

  if (!isOpen) return null;

  // Filter components by search
  const filteredComponents = AVAILABLE_COMPONENTS.filter(
    (component) =>
      component.label.toLowerCase().includes(search.toLowerCase()) ||
      component.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-white/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      {/* Modal */}
      <div className="relative mt-10 bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            {isLoading ? 'Adding Component...' : 'Add Component'}
          </h3>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        {/* Search Bar */}
        <div className="px-6 pt-4 pb-2">
          <input
            type="text"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Search components..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            disabled={isLoading}
          />
        </div>
        {/* Content */}
        <div className="p-6 pt-2 overflow-y-auto max-h-[60vh]">
          <div className="text-sm text-gray-500 mb-6">
            <p>Choose a component to add to your page. You can customize it after adding.</p>
          </div>
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}>
            {filteredComponents.length === 0 && (
              <div className="col-span-2 text-center text-gray-400 py-8">No components found.</div>
            )}
            {filteredComponents.map((component) => (
              <button
                key={component.name}
                className="flex flex-col items-stretch p-0 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                onClick={() => handleComponentSelect(component)}
                disabled={isLoading}
                style={{ minHeight: 220 }}
              >
                <div className="w-full aspect-[16/9] bg-blue-50 flex items-center justify-center overflow-hidden border-b border-gray-100 group-hover:bg-blue-100">
                  {component.image ? (
                    <img src={component.image} alt={component.name} className="object-cover w-full h-full" />
                  ) : (
                    <Puzzle className="w-12 h-12 text-blue-600" />
                  )}
                </div>
                <div className="w-full py-3 flex items-center justify-center">
                  <span className="font-semibold text-gray-900 text-base text-center w-full truncate">{component.name}</span>
                </div>
              </button>
            ))}
          </div>
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-3"></div>
              <span className="text-gray-600 font-medium">Adding component...</span>
              <span className="text-sm text-gray-500 mt-1">This will just take a moment</span>
            </div>
          )}
        </div>
        {/* Footer */}
        <div className="flex justify-end p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Adding...' : 'Cancel'}
          </button>
        </div>
      </div>
    </div>
  );
}
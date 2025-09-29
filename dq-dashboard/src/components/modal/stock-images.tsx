import { useState, useEffect } from 'react';
import { X, Search, Download, User, ExternalLink } from 'lucide-react';

interface StockImage {
  id: number;
  author: string;
  portfolio: string;
  description: string;
  width: number;
  height: number;
  qualities: {
    full: string;
    raw: string;
    regular: string;
    small: string;
    small_s3: string;
    thumb: string;
  };
  provider: string;
}

interface StockImagesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectImage?: (image: StockImage) => void;
}

export function StockImagesModal({ isOpen, onClose, onSelectImage }: StockImagesModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [images, setImages] = useState<StockImage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);
  const [imageErrors, setImageErrors] = useState<{ [id: number]: boolean }>({});

  const searchImages = async (query: string, page: number = 1) => {
    if (!query.trim()) {
      setError('Please enter a search term');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('ACCESS_TOKEN_KEY');
      console.log('Making API call with token:', token ? 'Token exists' : 'No token');
      console.log('API URL:', `/api/builder/images/search?query=${encodeURIComponent(query)}&page=${page}&per_page=12`);
      
      const response = await fetch(
        `/api/builder/images/search?query=${encodeURIComponent(query)}&page=${page}&per_page=12&_t=${Date.now()}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache',
          },
        }
      );

      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`Failed to fetch images: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      console.log('API Response data:', data);
      
      if (data.success) {
        const images = data.data.images || [];
        console.log('Images received:', images.length);
        console.log('First image data:', images[0]);
        console.log('First image URL:', images[0]?.qualities?.small);
        
        if (page === 1) {
          setImages(images);
        } else {
          setImages(prev => [...prev, ...images]);
        }
        setTotalResults(data.data.total);
        setCurrentPage(page);
        setHasSearched(true);
      } else {
        setError(data.message || 'Failed to fetch images');
      }
    } catch (err) {
      setError('Failed to search images. Please try again.');
      console.error('Search error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    searchImages(searchQuery, 1);
  };

  const loadMore = () => {
    if (!isLoading && searchQuery.trim()) {
      searchImages(searchQuery, currentPage + 1);
    }
  };

  const handleImageSelect = (image: StockImage) => {
    if (onSelectImage) {
      onSelectImage(image);
    }
  };

  const handleClose = () => {
    setSearchQuery('');
    setImages([]);
    setError('');
    setHasSearched(false);
    setCurrentPage(1);
    setTotalResults(0);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      ></div>

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl mx-4 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Stock Images</h3>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-6 border-b border-gray-200">
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for images (e.g., nature, business, technology)"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={isLoading}
              />
            </div>
            <button
              type="submit"
              disabled={isLoading || !searchQuery.trim()}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Searching...' : 'Search'}
            </button>
          </form>
          {error && (
            <p className="mt-2 text-sm text-red-600">{error}</p>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {!hasSearched && !isLoading && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Search for stock images to add to your project</p>
            </div>
          )}

          {hasSearched && images.length === 0 && !isLoading && (
            <div className="text-center py-12">
              <p className="text-gray-500">No images found for "{searchQuery}"</p>
              <p className="text-sm text-gray-400 mt-2">Try different keywords</p>
            </div>
          )}

          {images.length > 0 && (
            <>
              <div className="mb-4 text-sm text-gray-600">
                Found {totalResults.toLocaleString()} images
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {images.map((image) => (
                  <div
                    key={image.id}
                    className="group relative bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => handleImageSelect(image)}
                  >
                    <div className="aspect-square bg-gray-200 flex items-center justify-center">
                      {!imageErrors[image.id] ? (
                        <img
                          src={image.qualities.small}
                          alt={image.description || 'Stock image'}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 border border-blue-300 z-10"
                          loading="lazy"
                          onError={(e) => {
                            setImageErrors((prev) => ({ ...prev, [image.id]: true }));
                            console.error('Image failed to load:', image.qualities.small);
                            e.currentTarget.style.display = 'none';
                          }}
                          onLoad={() => {
                            console.log('Image loaded successfully:', image.qualities.small);
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                          <span className="text-xs">Image failed</span>
                          <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg>
                        </div>
                      )}
                    </div>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center pointer-events-none">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Download className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Image info */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="flex items-center text-white text-xs">
                        <User className="w-3 h-3 mr-1" />
                        <span className="truncate">{image.author}</span>
                        <a
                          href={image.portfolio}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-1 hover:text-blue-300"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <div className="text-white text-xs mt-1 opacity-75">
                        {image.width} × {image.height}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More Button */}
              {images.length < totalResults && (
                <div className="text-center mt-6">
                  <button
                    onClick={loadMore}
                    disabled={isLoading}
                    className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                  >
                    {isLoading ? 'Loading...' : 'Load More'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
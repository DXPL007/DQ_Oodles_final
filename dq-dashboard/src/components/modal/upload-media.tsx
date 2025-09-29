import { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { X, Upload, Image, Trash2, CheckCircle } from 'lucide-react';

interface UploadedMedia {
  id: string;
  original_name: string;
  path: string;
  mime_data: string;
  user_id: string;
  project_id: string;
  created_at?: string;
}

interface UploadMediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMedia?: (media: UploadedMedia) => void;
}

export function UploadMediaModal({ isOpen, onClose, onSelectMedia }: UploadMediaModalProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedMedia[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Get user and project info from Redux
  const { loggedInUser } = useSelector((state: any) => state.session);
  const { project } = useSelector((state: any) => state.builder);

  const handleFileSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const validFiles = Array.from(files).filter(file =>
      file.type.startsWith('image/') && file.size <= 10 * 1024 * 1024 // 10MB limit
    );

    if (validFiles.length > 0) {
      uploadFiles(validFiles);
    }
  };

  const uploadFiles = async (files: File[]) => {
    if (!loggedInUser?.id || !project?.id) {
      alert(`User or project information missing. User ID: ${loggedInUser?.id || 'MISSING'}, Project ID: ${project?.id || 'MISSING'}`);
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();

      // Add all files
      files.forEach(file => {
        formData.append('files', file);
      });

      // Add user and project IDs
      formData.append('user_id', loggedInUser.id);
      formData.append('project_id', project.id);

      const apiBaseUrl = import.meta.env.VITE_NEW_REACT_APP_BASE_URL || 'http://localhost:8000/api';
      const response = await fetch(`${apiBaseUrl}/builder/media`, {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer dev-token-12345`, // You might want to get this from auth
        },
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      if (response.ok) {
        const result = await response.json();
        // Fetch the uploaded media to get the full details
        await fetchUploadedMedia();
        console.log('Files uploaded successfully!');
      } else {
        const errorResult = await response.json();
        throw new Error(errorResult.message || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert(`Upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsUploading(false);
    }
  };

  const fetchUploadedMedia = async () => {
    if (!loggedInUser?.id || !project?.id) return;

    try {
      const apiBaseUrl = import.meta.env.VITE_NEW_REACT_APP_BASE_URL || 'http://localhost:8000/api';
      const response = await fetch(
        `${apiBaseUrl}/builder/media?user_id=${loggedInUser.id}&project_id=${project.id}`,
        {
          headers: {
            'Authorization': `Bearer dev-token-12345`,
          },
        }
      );

      if (response.ok) {
        const result = await response.json();
        // Handle different response formats
        let mediaFiles = [];
        if (result.success && result.data) {
          mediaFiles = result.data.rows || result.data;
        } else if (result.items) {
          mediaFiles = result.items;
        } else if (Array.isArray(result)) {
          mediaFiles = result;
        }
        setUploadedFiles(mediaFiles);
      } else {
        console.error('Failed to fetch media:', response.status, response.statusText);
      }
    } catch (error) {
      console.error('Failed to fetch uploaded media:', error);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files);
    }
  };

  const handleSelectMedia = (media: UploadedMedia) => {
    if (onSelectMedia) {
      onSelectMedia(media);
    }
    onClose();
  };

  // Fetch uploaded media when modal opens (only if user and project are available)
  useEffect(() => {
    if (isOpen && loggedInUser?.id && project?.id) {
      fetchUploadedMedia();
    }
  }, [isOpen, loggedInUser?.id, project?.id]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-6xl max-h-[90vh] shadow-xl overflow-hidden border border-gray-200 relative">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 p-2 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col lg:flex-row h-full">

          {/* Upload Area (Left) */}
          <div
            className={`w-full lg:w-1/2 p-6 border-b lg:border-b-0 lg:border-r border-gray-200 flex flex-col justify-center items-center text-center transition-all duration-200 ${dragActive ? 'bg-blue-50 border-blue-400' : 'bg-white'
              }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="w-12 h-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-800 mb-1">Upload Images</h3>
            <p className="text-sm text-gray-500 mb-4">Drag & drop or click to select files</p>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition disabled:opacity-50"
            >
              {isUploading ? 'Uploading...' : 'Select Files'}
            </button>
            <p className="text-xs text-gray-400 mt-3">
              JPG, PNG, GIF, WebP (Max 10MB each)
            </p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => handleFileSelect(e.target.files)}
              className="hidden"
            />
          </div>

          {/* Uploaded Media (Right) */}
          <div className="w-full lg:w-1/2 p-6 overflow-y-auto max-h-[90vh]">
            {uploadedFiles.length > 0 ? (
              <>
                <h3 className="text-lg font-medium text-gray-800 mb-4">
                  Uploaded Media <span className="text-gray-500">({uploadedFiles.length})</span>
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {uploadedFiles.map((media) => (
                    <div
                      key={media.id}
                      className="relative group bg-gray-100 rounded-xl overflow-hidden aspect-[4/3] cursor-pointer shadow-sm hover:shadow-md transition"
                      onClick={() => handleSelectMedia(media)}
                    >
                      <img
                        src={media.path}
                        alt={media.original_name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-200 flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-1">
                        <p className="text-white text-[10px] font-medium truncate">{media.original_name}</p>
                        <p className="text-white text-[10px] opacity-80">{media.mime_data}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : !isUploading ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Image className="w-14 h-14 text-gray-300 mb-4" />
                <p className="text-gray-500 text-sm font-medium">No media uploaded yet</p>
                <p className="text-xs text-gray-400">Upload some images to get started</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );

}

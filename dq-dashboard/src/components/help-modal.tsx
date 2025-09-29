import { useMemo, useState } from 'react'
import { X, Play } from 'lucide-react'

interface VideoItem {
  id: string
  title: string
  youtubeId: string
  duration?: string
}

interface HelpModalProps {
  isOpen: boolean
  onClose: () => void
  videos?: VideoItem[]
}

export default function HelpModal({ isOpen, onClose, videos = [] }: HelpModalProps) {
  const [activeId, setActiveId] = useState<string>(videos[0]?.id || '')
  const activeVideo = useMemo(() => videos.find(v => v.id === activeId) || videos[0], [videos, activeId])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[1050] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-5xl rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Getting Started Tutorials</h3>
            <p className="text-sm text-gray-500">Short walkthroughs to help you build faster</p>
          </div>
          <button onClick={onClose} className="p-2 rounded hover:bg-gray-100" aria-label="Close">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        <div className="px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-1 space-y-3 max-h-[60vh] overflow-auto pr-1">
            <h4 className="text-sm font-semibold text-gray-900">Playlist</h4>
            <div className="space-y-2">
              {(videos.length ? videos : [
                { id: 'v1', title: 'Create a new project', youtubeId: 'dQw4w9WgXcQ', duration: '2:14' },
                { id: 'v2', title: 'Edit content in Playground', youtubeId: 'dQw4w9WgXcQ', duration: '3:45' },
                { id: 'v3', title: 'Add pages and sections', youtubeId: 'dQw4w9WgXcQ', duration: '4:01' },
              ]).map((v) => (
                <button
                  key={v.id}
                  onClick={() => setActiveId(v.id)}
                  className={`w-full flex items-center gap-3 p-2 rounded border transition-colors text-left ${
                    (activeVideo?.id || videos[0]?.id) === v.id ? 'border-purple-300 bg-purple-50' : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className={`flex h-8 w-8 items-center justify-center rounded ${
                    (activeVideo?.id || videos[0]?.id) === v.id ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    <Play className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">
                      {v.title}
                    </div>
                    {v.duration && (
                      <div className="text-xs text-gray-500">{v.duration}</div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="aspect-video w-full rounded-lg overflow-hidden border border-gray-200 shadow">
              <iframe
                key={activeVideo?.youtubeId || 'default'}
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${activeVideo?.youtubeId || 'dQw4w9WgXcQ'}`}
                title={activeVideo?.title || 'Digital Qubes Tutorial'}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Close</button>
        </div>
      </div>
    </div>
  )
} 
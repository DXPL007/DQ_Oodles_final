import React from 'react'
import { useAppSelector } from '@/redux/hooks'

interface DeviceFrameProps {
  children: React.ReactNode
}

const DeviceFrame: React.FC<DeviceFrameProps> = ({ children }) => {
  const { previewDevice } = useAppSelector((state) => state.builder)

  // Mobile device frame
  if (previewDevice === 'mobile') {
    return (
      <div className="flex justify-center items-center min-h-full py-4">
        <div className="relative">
          {/* Mobile Frame */}
          <div 
            className="relative bg-gray-900 rounded-[1.8rem] p-1.5 shadow-xl"
            style={{ width: '320px', height: '568px' }}
          >
            {/* Screen */}
            <div 
              className="bg-white rounded-[1.5rem] overflow-hidden relative"
              style={{ width: '305px', height: '550px' }}
            >
              {/* Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-4 bg-gray-900 rounded-b-xl z-10"></div>
              
              {/* Content */}
              <div className="w-full h-full overflow-hidden">
                {children}
              </div>
            </div>
            
            {/* Home indicator */}
            <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-24 h-0.5 bg-gray-600 rounded-full"></div>
          </div>
        </div>
      </div>
    )
  }

  // Tablet device frame
  if (previewDevice === 'tablet') {
    return (
      <div className="flex justify-center items-center min-h-full py-4">
        <div className="relative">
          {/* Tablet Frame */}
          <div 
            className="relative bg-gray-900 rounded-[1.5rem] p-3 shadow-xl"
            style={{ width: '640px', height: '480px' }}
          >
            {/* Screen */}
            <div 
              className="bg-white rounded-[1.2rem] overflow-hidden relative"
              style={{ width: '616px', height: '454px' }}
            >
              {/* Content */}
              <div className="w-full h-full overflow-hidden">
                {children}
              </div>
            </div>
            
            {/* Home button */}
            {/* <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gray-700 rounded-full border border-gray-600"></div> */}
          </div>
        </div>
      </div>
    )
  }

  // Desktop (no frame)
  return <>{children}</>
}

export default DeviceFrame
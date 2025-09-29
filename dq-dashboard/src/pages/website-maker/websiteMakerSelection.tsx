import { 
  Sparkles, 
  Layout,
  ArrowRight,
  Zap
} from "lucide-react";



import { useRenderLogger } from "@/utils"

import { routes } from '@/utils/routes'
import { Link } from 'react-router-dom'

export function WebsiteBuilderStart() {
  useRenderLogger('Builder')
  return (
    <div className="bg-[#F7F7F7] min-h-screen mx-auto">
      {/* Header */}
      

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 style={{
                fontSize: '2.125rem', // ~text-lg
                fontWeight: 600,      // ~font-semibold
                color: '#18181b',
                marginBottom: 0
              }}className=" font-semibold text-slate-900 mb-4">
            Let's start building your dream website
          </h1>
        </div>

        {/* AI Generation Option - Centered */}
        <div className="flex justify-center max-w-4xl mx-auto">
          <Link to={routes.websiteMakerDetailsForm} className="group relative overflow-hidden bg-white/80 backdrop-blur-sm border border-slate-200/60 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer w-full max-w-lg">
            {/* AI Visual Area */}
            <div className="relative h-32 bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100 overflow-hidden">
              {/* Central AI Logo */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  {/* Main AI circle */}
                  <div className="w-24 h-24 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                    <span className="text-white font-bold text-2xl">AI</span>
                  </div>
                  
                  {/* Static rings */}
                  <div className="absolute -inset-8 border-2 border-purple-300/30 rounded-full"></div>
                  <div className="absolute -inset-12 border border-pink-300/20 rounded-full"></div>
                  
                  {/* Static sparkle effects */}
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full"></div>
                  <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-cyan-400 rounded-full"></div>
                  <div className="absolute top-6 -right-6 w-2 h-2 bg-purple-400 rounded-full"></div>
                  <div className="absolute bottom-6 -left-6 w-2 h-2 bg-pink-400 rounded-full"></div>
                </div>
              </div>

              {/* Website template thumbnails floating around */}
              <div className="absolute top-4 right-8 w-20 h-16 bg-white rounded-lg shadow-lg border border-slate-200 p-1 group-hover:translate-x-2 group-hover:-translate-y-1 group-hover:scale-105 transition-transform duration-300">
                <div className="flex space-x-1 mb-1">
                  <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-yellow-500 rounded-full"></div>
                  <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                </div>
                <div className="h-1 bg-slate-200 rounded mb-1"></div>
                <div className="h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded"></div>
              </div>

              <div className="absolute bottom-6 left-6 w-20 h-16 bg-slate-900 rounded-lg shadow-lg p-1 group-hover:-translate-x-2 group-hover:translate-y-1 group-hover:scale-105 transition-transform duration-300">
                <div className="h-1 bg-slate-700 rounded mb-1"></div>
                <div className="h-3 bg-orange-500 rounded mb-1"></div>
                <div className="h-1 bg-slate-700 rounded"></div>
              </div>

              <div className="absolute top-12 left-4 w-16 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-lg shadow-lg group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300 opacity-80">
                <div className="p-1">
                  <div className="h-1 bg-white/50 rounded mb-1"></div>
                  <div className="h-2 bg-white/70 rounded"></div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 group-hover:text-purple-600 transition-colors">
                    Generate website in seconds
                  </h3>
                  <p className="text-sm text-slate-600">
                    Let AI create your website in seconds.
                  </p>
                </div>
              </div>
              
              <button className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 hover:from-purple-700 hover:via-pink-700 hover:to-orange-700 text-white border-0 shadow-lg rounded-md px-4 py-3 font-medium text-sm transition-all duration-200 group flex items-center justify-center">
                <Zap className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-200" />
                Generate with AI
                <Sparkles className="w-4 h-4 ml-2 group-hover:rotate-12 transition-transform duration-200" />
              </button>
            </div>
          </Link>
        </div>

        {/* Additional Info */}
        {/* <div className="text-center mt-16">
          <p className="text-slate-500 text-sm">
            Don't worry, you can always customize your website later with our powerful editor.
          </p>
        </div> */}
      </main>
    </div>
  );
}

export default WebsiteBuilderStart;
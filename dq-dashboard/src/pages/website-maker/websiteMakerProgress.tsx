import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGenerateWebsiteWithAIMutation } from '@/redux/api'
import { routes } from '@/utils/routes'
import { getQueryParam } from '@/utils'
import { _Object } from '@/utils/interfaces'
import { CheckAnimateIcon } from '@/svg'
import { Sparkles, Zap, Palette, Globe, Check, ArrowRight } from 'lucide-react'
import React from 'react'

const websiteMakerProgress = () => {
  const projectId = getQueryParam('project_id')
  const navigate = useNavigate()
  const [generateWebsiteWithAI] = useGenerateWebsiteWithAIMutation()

  const [loading, setLoading] = useState<boolean>(true)
  const [results, setResults] = useState<_Object>({})
  const [currentStep, setCurrentStep] = useState<number>(0)
  const [progress, setProgress] = useState<number>(0)
  const [apiCompleted, setApiCompleted] = useState<boolean>(false)

  // Progress steps for the loader
  const progressSteps = [
    { id: 0, title: 'Analyzing Your Requirements', icon: Sparkles, description: 'Understanding your business needs and preferences' },
    { id: 1, title: 'Generating Content', icon: Zap, description: 'Creating personalized content for your website' },
    { id: 2, title: 'Designing Layout', icon: Palette, description: 'Crafting the perfect design and layout' },
    { id: 3, title: 'Building Your Website', icon: Globe, description: 'Assembling all components together' },
    { id: 4, title: 'Finalizing, this might take a while', icon: Check, description: 'Adding finishing touches and optimizations' }
  ]

  // Non-linear progress with realistic pauses and variable speeds
  useEffect(() => {
    if (loading && !apiCompleted) {
      let progressInterval: NodeJS.Timeout
      let lastUpdateTime = Date.now()
      let pauseStartTime = 0
      let isPaused = false
      let pauseDuration = 0

      const updateProgress = () => {
        const now = Date.now()
        const timeSinceLastUpdate = now - lastUpdateTime

        // Random pauses (10-30% chance every update)
        if (!isPaused && Math.random() < 0.15) {
          isPaused = true
          pauseStartTime = now
          pauseDuration = Math.random() * 3000 + 1000 // 1-4 second pause
        }

        // Check if pause is over
        if (isPaused && (now - pauseStartTime) >= pauseDuration) {
          isPaused = false
          lastUpdateTime = now
          return
        }

        // Skip update if paused
        if (isPaused) {
          return
        }

        setProgress(prev => {
          if (prev >= 99) return prev // Don't go beyond 99% until API completes

          let increment = 0
          const timeMultiplier = Math.min(timeSinceLastUpdate / 300, 1) // Normalize time difference

          // Non-linear progress with different speeds and occasional jumps
          if (prev < 15) {
            // Very fast initial burst (0-15%) - takes about 15 seconds
            increment = (Math.random() * 0.8 + 0.2) * timeMultiplier
          } else if (prev < 30) {
            // Slower but steady (15-30%) - takes about 20 seconds
            increment = (Math.random() * 0.3 + 0.1) * timeMultiplier
          } else if (prev < 50) {
            // Occasional jumps (30-50%) - takes about 25 seconds
            if (Math.random() < 0.3) {
              increment = (Math.random() * 1.5 + 0.5) * timeMultiplier // Big jump
            } else {
              increment = (Math.random() * 0.2 + 0.05) * timeMultiplier // Small increment
            }
          } else if (prev < 70) {
            // Steady progress (50-70%) - takes about 30 seconds
            increment = (Math.random() * 0.4 + 0.15) * timeMultiplier
          } else if (prev < 85) {
            // Slower with occasional pauses (70-85%) - takes about 25 seconds
            increment = (Math.random() * 0.25 + 0.08) * timeMultiplier
          } else if (prev < 95) {
            // Very slow crawl (85-95%) - takes about 20 seconds
            increment = (Math.random() * 0.15 + 0.03) * timeMultiplier
          } else {
            // Almost there (95-99%) - takes about 15 seconds
            increment = (Math.random() * 0.08 + 0.01) * timeMultiplier
          }

          const newProgress = Math.min(prev + increment, 99)
          
          // Update current step based on progress
          const stepThresholds = [12, 28, 48, 68, 88]
          let newStep = 0
          for (let i = 0; i < stepThresholds.length; i++) {
            if (newProgress > stepThresholds[i]) {
              newStep = i + 1
            }
          }
          setCurrentStep(newStep)
          
          lastUpdateTime = now
          return newProgress
        })
      }

      // Variable interval timing (200-800ms) for more realistic feel
      const scheduleNext = () => {
        const nextInterval = Math.random() * 600 + 200 // 200-800ms
        progressInterval = setTimeout(() => {
          updateProgress()
          if (loading && !apiCompleted) {
            scheduleNext()
          }
        }, nextInterval)
      }

      scheduleNext()

      return () => {
        if (progressInterval) {
          clearTimeout(progressInterval)
        }
      }
    }
  }, [loading, apiCompleted])

  useEffect(() => {
    if (projectId) {
      generateWebsiteWithAI(projectId)
        .unwrap()
        .then((response: _Object) => {
          setApiCompleted(true)
          setResults(response)
          setProgress(100)
          setCurrentStep(4)
          setTimeout(() => {
            setLoading(false)
            if (response?.success !== false) {
              setTimeout(() => {
                // Force reload to ensure fresh build files are loaded
                window.location.href = `/app/website-maker/builder/project/${projectId}`
              }, 2000)
            }
          }, 1000)
        })
        .catch((error) => {
          console.error('Failed to generate website with AI:', error)
          setApiCompleted(true)
          setResults({ error: true, message: 'Failed to generate website' })
          setProgress(100)
          setCurrentStep(4)
          setTimeout(() => {
            setLoading(false)
          }, 1000)
        })
    }
  }, [projectId, generateWebsiteWithAI, navigate])

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 relative overflow-hidden flex items-center justify-center">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-r from-indigo-400/10 to-cyan-400/10 rounded-full blur-xl animate-pulse" style={{animationDelay: '0.5s'}}></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 h-full flex flex-col justify-center">
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full max-h-[80vh] items-center">
            {/* Left Column - Header & Progress */}
            <div className="flex flex-col justify-center space-y-6">
              {/* Header Section */}
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4 shadow-lg">
                  <Sparkles className="w-8 h-8 text-white animate-pulse" />
                </div>
                
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                  Website Creation in Progress
                </h1>
                
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  We are carefully processing your needs and creating a personalized website designed specifically for you
                </p>
              </div>

              {/* Progress Bar */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                    <span className="text-sm font-bold text-blue-600">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-300 ease-out"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Current Step Indicator */}
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-3 shadow-lg">
                    {React.createElement(progressSteps[currentStep]?.icon || Check, { 
                      className: "w-6 h-6 text-white animate-pulse" 
                    })}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {progressSteps[currentStep]?.title || 'Processing...'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {progressSteps[currentStep]?.description || 'Please wait while we process your request.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Progress Steps */}
            <div className="flex flex-col justify-center mt-20">
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 h-fit max-h-[500px] overflow-hidden">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 text-center">Generation Process</h4>
                <div className="space-y-4">
                  {progressSteps.map((step, index) => {
                    const isCompleted = currentStep > index && step.id !== 4
                    const isActive = currentStep === index && (step.id !== 4 || loading)

                    return (
                      <div key={step.id} className="flex items-center space-x-3">
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isCompleted 
                            ? 'bg-green-500 text-white' 
                            : isActive || (step.id === 4 && currentStep >= 4)
                            ? 'bg-blue-500 text-white animate-pulse' 
                            : 'bg-gray-200 text-gray-400'
                        }`}>
                          {isCompleted && step.id !== 4 ? (
                            <Check className="w-4 h-4" />
                          ) : step.id === 4 && currentStep >= 4 ? (
                            // Show loader for final step when reached
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            React.createElement(step.icon || Check, { className: "w-4 h-4" })
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className={`text-sm font-medium transition-colors duration-300 ${
                            isCompleted 
                              ? 'text-green-700' 
                              : isActive 
                              ? 'text-blue-700' 
                              : 'text-gray-500'
                          }`}>
                            {step.title}
                          </div>
                        </div>

                        {isCompleted && step.id !== 4 && (
                          <div className="text-green-500">
                            <Check className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>

                {/* Fun Fact */}
                <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100">
                  <div className="text-center">
                    <h5 className="text-sm font-semibold text-gray-900 mb-1 flex items-center justify-center gap-1">
                      <span className="text-blue-500">💡</span> Did you know?
                    </h5>
                    <p className="text-xs text-gray-700">
                      Our AI analyzes thousands of design patterns to create your unique website.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-lg">
              {results?.error === false ? (
                <div className="space-y-6">
                  {/* Success Animation */}
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500 rounded-full mb-4 shadow-lg">
                    <Check className="w-10 h-10 text-white" />
                  </div>
                  
                  <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      <span className="mr-2">🎉</span>Your Website is Ready!
                    </h2>
                    <p className="text-lg text-gray-600 mb-6">
                      Your AI-powered website has been successfully generated. You'll be redirected to the editor shortly.
                    </p>
                    
                    <div className="inline-flex items-center space-x-2 text-blue-600 font-medium">
                      <span>Redirecting to editor</span>
                      <ArrowRight className="w-4 h-4 animate-pulse" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Error State */}
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-red-500 rounded-full mb-4 shadow-lg">
                    <span className="text-white text-2xl">⚠️</span>
                  </div>
                  
                  <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      Oops! Something went wrong
                    </h2>
                    <p className="text-lg text-red-600 mb-6">
                      {results?.message || 'Failed to generate website'}
                    </p>
                    
                    <button 
                      onClick={() => window.location.reload()}
                      className="inline-flex items-center space-x-2 bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
                    >
                      <span>Try Again</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default websiteMakerProgress
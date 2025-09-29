import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { v4 as uuidv4 } from 'uuid'
import Select from 'react-select'
import { ChevronLeft, ChevronRight, Search, Sparkles, Building2, Palette, Check, Layout } from 'lucide-react'

import { useGetCategoriesQuery, useCreateBuilderProjectMutation } from '@/redux/api'
import { routes } from '@/utils/routes'
import { useRenderLogger } from '@/utils'
import { InputField, TextArea } from '@/components/form-inputs'
import { Creative, Elegant, Minimalistic, Professional } from './index'

type Category = {
  id: string
  name: string
}

type CategoriesResponse = {
  items: Category[]
}

type Template = {
  id: string
  name: string
  description: string
  category: string
  tags: string[]
  author: string
  preview_image: string
}

const TEMPLATES: Template[] = [
  {
    id: "template1",
    name: "Serenity",
    description: "Clean style for modern businesses",
    category: "business",
    tags: ["corporate", "professional", "modern", "responsive"],
    author: "Template Designer",
    preview_image: "preview.jpg"
  },
  {
    id: "template2", 
    name: "Velour",
    description: "Dynamic and creative style for innovative businesses",
    category: "business",
    tags: ["creative", "dynamic", "modern", "responsive"],
    author: "Template Designer",
    preview_image: "preview.jpg"
  }
]

const STEPS = [
  { id: 1, title: 'Category', icon: Building2, description: 'Choose your business type' },
  { id: 2, title: 'Details', icon: Sparkles, description: 'Tell us about your business' },
  { id: 3, title: 'Template', icon: Layout, description: 'Select your template design' },
  // { id: 4, title: 'Style', icon: Palette, description: 'Pick your design style' }
]

const websiteMakerDetailsForm = () => {
  const [currentStep, setCurrentStep] = useState<number>(1)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [results, setResults] = useState<CategoriesResponse>({ items: [] })
  const [customCategory, setCustomCategory] = useState<string>('')

  const navigate = useNavigate()
  useRenderLogger('Ai')

  const { data: categoriesData } = useGetCategoriesQuery({})
  const [createBuilderProject] = useCreateBuilderProjectMutation()

  useEffect(() => {
    if (categoriesData) {
      setResults(categoriesData)
    }
  }, [categoriesData])

  // Function to find closest matching category
  const findClosestCategory = (input: string, categories: Category[]) => {
    if (!input.trim() || categories.length === 0) return null
    
    const inputLower = input.toLowerCase().trim()
    
    // First, try exact match
    const exactMatch = categories.find(cat => 
      cat.name.toLowerCase() === inputLower
    )
    if (exactMatch) return exactMatch
    
    // Then try partial match (category name contains input or vice versa)
    const partialMatch = categories.find(cat => 
      cat.name.toLowerCase().includes(inputLower) || 
      inputLower.includes(cat.name.toLowerCase())
    )
    if (partialMatch) return partialMatch
    
    // Finally, try keyword matching for common business types
    const keywordMatches: { [key: string]: string[] } = {
      'restaurant': ['food', 'dining', 'cafe', 'kitchen', 'culinary', 'eatery'],
      'technology': ['tech', 'software', 'app', 'digital', 'IT', 'development'],
      'healthcare': ['medical', 'health', 'clinic', 'doctor', 'wellness', 'therapy'],
      'education': ['school', 'learning', 'training', 'course', 'academic', 'teaching'],
      'retail': ['shop', 'store', 'ecommerce', 'sales', 'merchandise', 'boutique'],
      'consulting': ['advisor', 'consultant', 'professional services', 'expert'],
      'fitness': ['gym', 'workout', 'exercise', 'sports', 'wellness', 'training'],
      'beauty': ['salon', 'spa', 'cosmetics', 'skincare', 'makeup', 'styling']
    }
    
    for (const [categoryName, keywords] of Object.entries(keywordMatches)) {
      const matchingCategory = categories.find(cat => 
        cat.name.toLowerCase().includes(categoryName)
      )
      if (matchingCategory && keywords.some(keyword => 
        inputLower.includes(keyword) || keyword.includes(inputLower)
      )) {
        return matchingCategory
      }
    }
    
    // If no match found, return the first category as default
    return categories[0] || null
  }

  const validationSchema = Yup.object({
    category: Yup.string().label('Category').required(),
    name: Yup.string().label('Name').required().min(2).max(50),
    description: Yup.string().label('Description').required(),
    template_id: Yup.string().label('Template').required()
  })

  const formik = useFormik({
    initialValues: {
      category: '',
      name: '',
      description: '',
      template_id: '',
      category_id: ''
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      setIsLoading(true)

      const payload = {
        name: values.name,
        description: values.description,
        category: values.category,
        template_id: values.template_id
      }

      createBuilderProject(payload)
        .unwrap()
        .then((results: { success: boolean; data: { project: { id: string } } }) => {
          if (results?.success === true && results?.data?.project?.id) {
            // Redirect to progress page instead of directly to builder
            navigate(`/app/website-maker/progress?project_id=${results?.data?.project?.id}`)
          }
        })
        .catch((error) => {
          console.error('Failed to create project:', error)
        })
        .finally(() => {
          setIsLoading(false)
        })
    }
  })

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formik.values.category_id && !formik.errors.category_id
      case 2:
        return (
          formik.values.name &&
          !formik.errors.name &&
          formik.values.description &&
          !formik.errors.description
        )
      case 3:
        return !!formik.values.template_id
      default:
        return false
    }
  }

  const handleNext = () => {
    if (isStepValid() && currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6 w-full">
            <div className="text-center">
              <h1 style={{
                fontSize: '2.125rem', // ~text-lg
                fontWeight: 600,      // ~font-semibold
                color: '#18181b',
                marginBottom: 20
              }} className="text-3xl font-bold text-gray-900 mb-3">
                Which category best fits your business?
              </h1>
              <p className="text-lg text-gray-600 max-w-xl mx-auto">
                Select the category that best suits your needs, and we'll tailor unique solutions.
              </p>
            </div>

            <div className="max-w-xl mx-auto space-y-4">
              {/* Dropdown with existing categories */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <Select
                  options={
                    results?.items?.map((category: { name: string; id: string }) => ({
                      value: category.name,
                      label: category.name,
                      id: category.id
                    })) || []
                  }
                  placeholder="Select from popular categories..."
                  className="react-select-container"
                  classNamePrefix="react-select"
                  value={
                    formik.values.category && results?.items?.find(item => item.name === formik.values.category)
                      ? {
                          value: formik.values.category,
                          label: formik.values.category
                        }
                      : null
                  }
                  onChange={(selectedOption: any) => {
                    formik.setFieldValue('category', selectedOption?.value)
                    formik.setFieldValue('category_id', selectedOption?.id)
                    formik.setFieldTouched('category', true)
                    // Clear custom input when selecting from dropdown
                    setCustomCategory('')
                  }}
                  onBlur={() => {
                    formik.setFieldTouched('category', true)
                  }}
                  menuPortalTarget={typeof window !== 'undefined' ? document.body : null}
                  styles={{
                    control: (provided, state) => ({
                      ...provided,
                      borderRadius: '50px',
                      border: '2px solid #e5e7eb',
                      boxShadow: state.isFocused ? '0 0 0 3px rgba(59, 130, 246, 0.1)' : 'none',
                      '&:hover': {
                        borderColor: '#3b82f6'
                      },
                      paddingLeft: '2.5rem',
                      paddingTop: '0.25rem',
                      paddingBottom: '0.25rem',
                      fontSize: '1rem',
                      minHeight: '44px'
                    }),
                    placeholder: (provided) => ({
                      ...provided,
                      color: '#9ca3af'
                    }),
                    menuPortal: (provided) => ({
                      ...provided,
                      zIndex: 9999
                    }),
                    menu: (provided) => ({
                      ...provided,
                      zIndex: 9999,
                      borderRadius: '1rem',
                      border: '2px solid #e5e7eb',
                      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
                    })
                  }}
                />
              </div>

              {/* Divider with "OR" */}
              <div className="flex items-center">
                <div className="flex-1 border-t border-gray-200"></div>
                <div className="px-4 text-sm text-gray-500 bg-white rounded-full">OR</div>
                <div className="flex-1 border-t border-gray-200"></div>
              </div>

              {/* Custom category input */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Building2 className="h-4 w-4 text-gray-400" />
                </div>
                <InputField
                  type="text"
                  name="custom_category"
                  className="w-full rounded-full border-2 border-gray-200 pl-12 pr-5 py-3 text-base placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all duration-200"
                  placeholder="Or describe your business type..."
                  value={customCategory}
                  onChange={(e) => {
                    const value = e.target.value
                    setCustomCategory(value)
                    if (value.trim()) {
                      // Set custom category and find closest match
                      formik.setFieldValue('category', value)
                      // Find closest matching category ID or use a default
                      const closestMatch = findClosestCategory(value, results?.items || [])
                      formik.setFieldValue('category_id', closestMatch?.id || '')
                      formik.setFieldTouched('category', true)
                    } else {
                      formik.setFieldValue('category', '')
                      formik.setFieldValue('category_id', '')
                    }
                  }}
                />
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6 w-full">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                Tell us more about your business
              </h1>
              <p className="text-lg text-gray-600 max-w-xl mx-auto">
                Provide your business name and a brief description.
              </p>
            </div>

            <div className="max-w-xl mx-auto space-y-4">
              <div>
                <InputField
                  type="text"
                  name="name"
                  className="w-full rounded-full border-2 border-gray-200 px-5 py-3 text-base placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all duration-200"
                  placeholder="Enter your business name"
                  value={formik.values.name}
                  onChange={(e) => formik.setFieldValue('name', e.target.value)}
                  required
                />
              </div>

              <div>
                <TextArea
                  className="w-full rounded-2xl border-2 border-gray-200 px-5 py-3 text-base placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all duration-200 resize-none"
                  placeholder="Describe your business in a few sentences"
                  name="description"
                  value={formik.values.description}
                  onChange={(e) => formik.setFieldValue('description', e.target.value)}
                  rows={4}
                />
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4 w-full">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Choose your design
              </h1>
              <p className="text-base text-gray-600 max-w-xl mx-auto">
                Select a style that fits your business and needs.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {TEMPLATES.map((template) => (
                  <label
                    key={template.id}
                    className={`relative flex flex-col rounded-xl border-2 bg-white p-4 cursor-pointer transition-all duration-200 hover:shadow-lg ${
                      formik.values.template_id === template.id 
                        ? 'border-blue-500 ring-2 ring-blue-100 shadow-lg' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="template_id"
                      value={template.id}
                      checked={formik.values.template_id === template.id}
                      onChange={(e) => {
                        formik.setFieldValue('template_id', e.target.value)
                        formik.setFieldTouched('template_id', true)
                      }}
                      className="sr-only"
                    />
                    
                    {/* Template Preview - Reduced height */}
                    <div className="h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-3 flex items-center justify-center">
                      <Layout className="h-8 w-8 text-gray-400" />
                    </div>
                    
                    {/* Template Info */}
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-gray-900 mb-1">
                        {template.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {template.description}
                      </p>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {template.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Selection Indicator */}
                    {formik.values.template_id === template.id && (
                      <div className="absolute top-3 right-3 bg-blue-500 text-white rounded-full p-1">
                        <Check className="h-4 w-4" />
                      </div>
                    )}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-cyan-100 pt-20 overflow-hidden relative">
      {/* AI-themed animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full blur-lg animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-r from-purple-400/15 to-pink-400/15 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-r from-indigo-400/20 to-cyan-400/20 rounded-full blur-xl animate-pulse" style={{animationDelay: '0.5s'}}></div>
      </div>
      <div className="container mx-auto px-4 h-full flex flex-col">
        {/* Progress Steps - More Compact */}
        <div className="max-w-2xl mx-auto mb-6">
          <div className="flex items-center justify-between">
            {STEPS.map((step, index) => {
              const Icon = step.icon
              const isActive = currentStep === step.id
              const isCompleted = currentStep > step.id
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-200 ${
                        isCompleted
                          ? 'bg-green-500 border-green-500 text-white'
                          : isActive
                          ? 'bg-blue-500 border-blue-500 text-white'
                          : 'bg-white border-gray-300 text-gray-400'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Icon className="h-4 w-4" />
                      )}
                    </div>
                    <div className="mt-1 text-center">
                      <div className={`text-xs font-medium ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
                        {step.title}
                      </div>
                    </div>
                  </div>
                  
                  {index < STEPS.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-3 transition-all duration-200 ${
                        currentStep > step.id ? 'bg-green-500' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Form Content - Flex Grow */}
        <form onSubmit={formik.handleSubmit} className="flex-1 flex flex-col max-w-5xl mx-auto w-full relative z-10">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 md:p-8 flex-1 flex items-center justify-center">
            {renderStepContent()}
          </div>

          {/* Navigation Buttons - Compact */}
          <div className="flex items-center justify-between max-w-lg mx-auto mt-4 mb-4 px-4">
            <button
              type="button"
              onClick={handlePrev}
              className={`flex items-center space-x-1 px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                currentStep === 1 || isLoading
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              disabled={currentStep === 1 || isLoading}
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="text-sm">Back</span>
            </button>

            <div className="flex space-x-1">
              {STEPS.map((step) => (
                <div
                  key={step.id}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                    currentStep === step.id ? 'bg-blue-500 w-6' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button
              type={currentStep === 3 ? 'submit' : 'button'}
              onClick={currentStep === 3 ? undefined : handleNext}
              disabled={!isStepValid() || isLoading}
              className={`flex items-center space-x-1 px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                !isStepValid() || isLoading
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-500 text-white hover:bg-blue-600 shadow-lg hover:shadow-xl'
              }`}
            >
              <span className="text-sm">{currentStep === 3 ? 'Create Project' : 'Next'}</span>
              {currentStep !== 3 && <ChevronRight className="h-4 w-4" />}
              {isLoading && (
                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default websiteMakerDetailsForm
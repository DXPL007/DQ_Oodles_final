import { useEffect, useState } from 'react'

import { useGetCategoriesQuery, useGetProjectsQuery } from '@/redux/api'

import { _Object } from '@/utils/interfaces'
import { useRenderLogger } from '@/utils'

import { Pagination, TemplateBox } from '@/components'

import { DropDownIcon, SearchIcon, ModalCloseIcon } from '../svg'

const Templates = () => {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
  const [searchValue, setSearchValue] = useState('')
  const [filtersData, setFiltersData] = useState<_Object>({
    page: 1,
    per_page: 8,
    sort: '-created_at',
    q: '',
    filters: {
      category_id: ''
    }
  })

  useRenderLogger('Templates')

  // RTK Query hooks
  const { data: categoriesData, isLoading: categoriesLoading } = useGetCategoriesQuery(undefined)
  const { data: projectsData, isLoading: projectsLoading } = useGetProjectsQuery(filtersData)

  const categories = categoriesData?.items || []
  const projects = projectsData || {}
  const isSkelton = projectsLoading

  return (
    <section>
      <div className="bg-white py-6 text-center">
        <div className="container mx-auto px-5">
          <h1 className="mb-2">Choose a template and start creating</h1>

          <div className="flex justify-center text-center">
            <div className="relative w-full max-w-3xl">
              <form
                className="flex items-center"
                onSubmit={(e: any) => {
                  e.preventDefault()
                  const formData = new FormData(e.target)
                  setFiltersData((prev) => ({
                    ...prev,
                    page: 1,
                    q: formData.get('q')
                  }))
                }}
              >
                <SearchIcon className="absolute left-0 top-1/2 -mr-[20px] h-5 w-5 -translate-y-1/2 transform text-gray-600" />

                <input
                  type="text"
                  name="q"
                  placeholder="Search templates..."
                  className="border-bottom-gradient peer min-h-10 w-full rounded-md border-transparent px-3 py-4 pl-8 text-lg text-gray-700 placeholder-gray-600 shadow-sm transition duration-300 focus:border-gray-500 focus:outline-none focus:ring-0 lg:text-xl"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                />

                <button
                  type="button"
                  className="absolute right-2 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-600 opacity-0 transition-opacity peer-focus:opacity-100"
                  onClick={() => {
                    setSearchValue('')
                    setFiltersData((prev) => ({
                      ...prev,
                      page: 1,
                      q: ''
                    }))
                  }}
                >
                  <ModalCloseIcon />
                </button>
              </form>
            </div>
          </div>

          <div className="mx-auto mb-2 mt-6 flex w-full max-w-3xl items-center space-x-2">
            <p className="mr-3 whitespace-nowrap text-sm font-medium">Top Picks</p>
            <hr className="h-7 border-l border-gray-300" />
            {categories.length > 0 ? (
              <div className="scrollbar-hide flex items-center space-x-2 overflow-x-auto">
                <button
                  onClick={() => {
                    setSearchValue('')
                    setSelectedCategory(null)
                    setFiltersData((prev) => ({
                      page: 1,
                      filters: {
                        category_id: '',
                        q: ''
                      }
                    }))
                  }}
                  className={`whitespace-nowrap rounded-md px-6 py-1.5 text-sm font-medium ${selectedCategory === null ? 'bg-gray-300' : ''}`}
                >
                  All
                </button>

                {categories
                  ?.filter((item: _Object) => item.top_picks === true)
                  ?.map((category: _Object, i: number) => (
                    <button
                      key={i}
                      onClick={() => {
                        setSelectedCategory(category.id)
                        setFiltersData((prev) => ({
                          ...prev,
                          page: 1,
                          filters: {
                            category_id: category?.id
                          }
                        }))
                      }}
                      className={`whitespace-nowrap rounded-md px-6 py-1.5 text-sm font-medium ${selectedCategory === category.id ? 'bg-gray-300' : ''}`}
                    >
                      {category.name}
                    </button>
                  ))}
              </div>
            ) : (
              SkeletonTopPicks()
            )}
          </div>
        </div>
      </div>

      <div className="py-8">
        <div className="container mx-auto px-5">
          <div className="mb-6 block w-full items-center gap-16 sm:flex">
            <h2 className="mb-4 text-lg font-medium text-gray-900 sm:mb-0">
              All Responsive Templates
            </h2>

            <div className="relative w-fit">
              <select
                className="appearance-none rounded-md border border-gray-300 px-4 py-2 pr-8 font-medium text-gray-700 focus:border-gray-500 focus:outline-none focus:ring-0"
                value={selectedCategory ?? ''}
                onChange={(e) => {
                  const selectedId: any = e.target.value === '' ? null : e.target.value
                  setSelectedCategory(selectedId)
                  setFiltersData((prev) => ({
                    ...prev,
                    page: 1,
                    filters: {
                      category_id: selectedId
                    }
                  }))
                }}
              >
                <option value="-1">All</option>
                {categories?.map((category: _Object, i: number) => (
                  <option key={i} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <DropDownIcon className="absolute right-3 top-1/2 h-3 w-3 -translate-y-1/2 transform text-gray-600" />
            </div>
          </div>
          {projects?.items?.length > 0 && !isSkelton && (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {projects?.items?.map((item: any, i: number) => (
                <li className="gallery-item rounded-lg bg-white shadow-lg" key={i}>
                  <TemplateBox {...item} />
                </li>
              ))}
            </ul>
          )}
          {!isSkelton && projects?.items?.length === 0 && (
            <p className="text-center text-gray-500">No record found</p>
          )}
          {isSkelton && SkeletonGrid()}

          {projects?.pagination?.total_pages > 1 && (
            <Pagination
              pageCount={projects?.pagination?.total_pages}
              onPageChange={(i: { selected: number }) =>
                setFiltersData((prev) => ({
                  ...prev,
                  page: i.selected + 1
                }))
              }
            />
          )}
        </div>
      </div>
    </section>
  )
}

export default Templates

const SkeletonTopPicks = () => {
  return (
    <>
      <div className="flex h-12 animate-pulse items-center space-x-3">
        <div className="h-8 w-20 rounded-md bg-gray-300"></div>
        <div className="h-8 w-20 rounded-md bg-gray-300"></div>
        <div className="h-8 w-20 rounded-md bg-gray-300"></div>
        <div className="h-8 w-20 rounded-md bg-gray-300"></div>
      </div>
    </>
  )
}

const SkeletonGrid = () => {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
      {[...Array(4)].map((_, i) => (
        <div className="block w-full rounded-md" key={i}>
          <div className="animate-pulse">
            <div className="aspect-[170/110] rounded-t-md bg-gray-300"></div>
            <div className="bg-gray-200 p-4">
              <div className="h-4 w-3/4 rounded bg-gray-300"></div>
            </div>
          </div>
        </div>
      ))}
    </ul>
  )
}

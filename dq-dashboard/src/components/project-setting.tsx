import { useState } from 'react'

import { useRenderLogger } from '@/utils'

import TextArea from './form-inputs/textarea'
import { InputField } from './form-inputs'

import { Placeholder } from '@/assets/images'
import { ModalCloseIcon, Upload, ViewSitemap } from '@/svg'

const ProjectSetting = () => {
  const [activeTab, setActiveTab] = useState('general')

  useRenderLogger('ProjectSetting')

  const tabs = [
    { id: 'general', label: 'General' },
    { id: 'seo', label: 'SEO' },
    { id: 'domain', label: 'Domain' },
    { id: 'marketing', label: 'Marketing Integrations' },
    { id: 'cookies', label: 'Cookies' }
  ]

  return (
    <>
      <div className="modal-dialog modal-dialog-centered w-[calc(100%-32px)] lg:w-[60rem]">
        <div className="modal-content flex min-h-[630px] rounded-3xl">
          <button className="absolute right-5 top-5" data-modal-hide="ProjectSetting-modal">
            <ModalCloseIcon className="h-6 w-6" />
          </button>

          <div className="w-full">
            <div className="p-7 pb-0">
              <h5 className="text-center">Website Settings</h5>

              <div className="flex justify-center border-b border-gray-200">
                <ul className="my-6 flex space-x-4 overflow-x-auto">
                  {tabs.map((tab, i: number) => (
                    <li key={i}>
                      <button
                        className={`whitespace-nowrap rounded-full px-7 py-2 text-sm font-medium transition-colors duration-200 ${
                          activeTab === tab.id
                            ? 'bg-blue-900 text-white hover:bg-blue-900'
                            : 'bg-gray-100 text-gray-900 hover:bg-blue-900 hover:text-white'
                        }`}
                        onClick={() => setActiveTab(tab.id)}
                      >
                        {tab.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-7 pt-4">
              {activeTab === 'general' && (
                <>
                  <div className="mb-5 border-b border-gray-200 pb-5">
                    <h5 className="mb-4">Website Settings</h5>
                    <label className="mb-1 block text-sm font-medium text-gray-900">
                      Edit your site name to easily find it on My Projects List
                    </label>

                    <InputField type="text" name="site-name" placeholder="Site name" />
                  </div>

                  <div className="mb-5 border-b border-gray-200 pb-5">
                    <h5 className="mb-3">Sitemap</h5>

                    <p className="mb-3 block text-sm font-medium text-gray-900">
                      We automatically Generate an XML sitemap for your website. The sitemap updates
                      every time you publish your website.
                    </p>

                    <button className="flex items-center gap-2 rounded-full bg-blue-900 px-7 py-2 text-sm font-medium text-white hover:bg-blue-900">
                      View Sitemap <ViewSitemap className="w-4" />
                    </button>
                  </div>

                  <div className="mb-5 border-b border-gray-200 pb-5">
                    <h5 className="mb-3">Favicon</h5>

                    <div className="flex items-center space-x-4">
                      <div className="flex h-20 w-24 items-center justify-center rounded-md border border-gray-300 p-2 lg:h-24">
                        <img src={Placeholder} className="h-full w-full rounded-md object-cover" />
                      </div>

                      <div>
                        <label
                          className="label-upload-photo flex w-fit items-center gap-2 rounded-full border border-gray-300 bg-gray-100 px-6 py-2 text-blue-900 lg:py-2.5"
                          htmlFor="upload-photo"
                        >
                          Upload <Upload className="h-3 w-3" />
                        </label>

                        <input type="file" name="photo" id="upload-photo" onChange={() => ''} />

                        <p className="mt-1 text-sm text-gray-500">
                          <strong>Recommended size</strong> 32x32px, <strong>format</strong>{' '}
                          .png/.ico
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-5 border-b border-gray-200 pb-5">
                    <h5 className="mb-3">Logo</h5>

                    <div className="flex items-center space-x-4">
                      <div className="flex h-20 w-24 items-center justify-center rounded-md border border-gray-300 p-2 lg:h-24">
                        <img src={Placeholder} className="h-full w-full rounded-md object-cover" />
                      </div>

                      <div>
                        <label
                          className="label-upload-photo flex w-fit items-center gap-2 rounded-full border border-gray-300 bg-gray-100 px-6 py-2 text-blue-900 lg:py-2.5"
                          htmlFor="upload-photo"
                        >
                          Upload <Upload className="h-3 w-3" />
                        </label>

                        <input type="file" name="photo" id="upload-photo" onChange={() => ''} />

                        <p className="mt-1 text-sm text-gray-500">
                          <strong>Recommended size</strong> 32x32px, <strong>format</strong>
                          .png/.ico
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3">
                    <button className="rounded-full bg-gray-100 px-8 py-2.5 text-sm font-medium text-gray-900 hover:bg-blue-900 hover:text-white">
                      Discard
                    </button>
                    <button className="rounded-full bg-blue-900 px-8 py-2.5 text-sm font-medium text-white hover:bg-blue-900">
                      Save
                    </button>
                  </div>
                </>
              )}

              {activeTab === 'seo' && (
                <>
                  <div className="mb-5 border-b border-gray-200 pb-5 last:border-none">
                    <h5 className="mb-4">Meta Title </h5>
                    <label className="mb-1 block text-sm font-medium text-gray-900">
                      The title element defines a title in the browser toolbar, provides a title for
                      the page when it is added to favorites and displays a title for the page in
                      search-engine results.
                    </label>

                    <InputField
                      type="text"
                      name="traveler-template"
                      placeholder="Traveler template"
                    />
                  </div>

                  <div className="mb-5 border-b border-gray-200 pb-5 last:border-none">
                    <h5 className="mb-4">Meta Description </h5>
                    <label className="mb-1 block text-sm font-medium text-gray-900">
                      Description of your website is a snippet of up to 160 characters a tag in
                      HTML-which summarizes a page&apos;s content, displayed on search engine
                      results pages.
                    </label>

                    <TextArea placeholder="Description of your project" />
                  </div>
                </>
              )}

              {activeTab === 'domain' && (
                <div className="text-gray-700">Customize your preferences in the Domain tab.</div>
              )}

              {activeTab === 'marketing' && (
                <div className="text-gray-700">
                  Customize your preferences in the Marketing tab.
                </div>
              )}

              {activeTab === 'cookies' && (
                <div className="text-gray-700">Customize your preferences in the Cookies tab.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProjectSetting

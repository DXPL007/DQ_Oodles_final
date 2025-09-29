import { useRenderLogger } from '@/utils'

import { Placeholder } from '@/assets/images'

const TemplateBox = (props: { name: string }) => {
  useRenderLogger('TemplateBox')

  return (
    <>
      <button className="group block text-gray-900">
        <div className="aspect-[170/110] overflow-hidden rounded-t-md">
          <img
            src={Placeholder}
            alt="Portfolio Template"
            className="h-full w-full transform object-cover transition duration-150 ease-linear group-hover:scale-105"
          />
        </div>
        <h6 className="p-4 text-start">{props?.name}</h6>
      </button>
      {!props?.name && (
        <div className="block w-full max-w-sm rounded-md p-4">
          <div className="animate-pulse">
            <div className="aspect-[170/110] rounded-t-md bg-gray-300"></div>
            <div className="bg-gray-200 p-4">
              <div className="h-4 w-3/4 rounded bg-gray-400"></div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
export default TemplateBox

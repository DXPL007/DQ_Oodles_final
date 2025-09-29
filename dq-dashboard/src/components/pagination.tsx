import ReactPaginate from 'react-paginate'

import { type _Object } from '@/utils/interfaces'

import { LeftArrow, RightArrow } from '../svg'

const Pagination: React.FC<_Object> = ({ pageCount, onPageChange }) => {
  return (
    <ReactPaginate
      previousLabel={<LeftArrow className="h-3 w-3" />}
      nextLabel={<RightArrow className="h-3 w-3" />}
      breakLabel="..."
      pageCount={pageCount}
      marginPagesDisplayed={1}
      pageRangeDisplayed={2}
      onPageChange={onPageChange}
      containerClassName="flex space-x-4 justify-center mt-8 pagination"
      pageClassName="text-base w-8 h-8 rounded-md bg-white hover:bg-blue-900 hover:text-white font-medium text-black flex items-center justify-center"
      activeClassName="text-white active"
      previousClassName="w-8 h-8 bg-white rounded-md hover:bg-blue-900 hover:text-white"
      nextClassName="w-8 h-8 bg-white rounded-md hover:bg-blue-900 hover:text-white"
      disabledClassName="opacity-50 cursor-not-allowed"
      disabledLinkClassName="cursor-not-allowed"
      breakClassName="text-2xl"
    />
  )
}

export default Pagination

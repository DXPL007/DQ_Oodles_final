const Loading = () => {
  return (
    <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-gray-100">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-gray-400"></div>
    </div>
  )
}
export default Loading

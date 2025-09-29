const Tooltip = ({ name, position = 'top' }: { name: string; position?: 'top' | 'bottom' }) => {
  const isTop = position === 'top'

  return (
    <div
      className={`absolute left-1/2 -translate-x-1/2 ${
        isTop ? 'bottom-full mb-2' : 'top-full mt-2'
      } invisible w-max rounded-md bg-gray-900 px-3 py-1.5 text-xs text-white opacity-0 transition-opacity duration-300 group-hover:visible group-hover:opacity-100`}
    >
      {name}
      <div
        className={`absolute left-1/2 -translate-x-1/2 ${
          isTop ? 'top-full border-t-gray-900' : '-top-1 border-b-gray-900'
        } h-0 w-0 border-l-4 border-r-4 border-l-transparent border-r-transparent ${
          isTop ? 'border-t-4' : 'border-b-4'
        }`}
      ></div>
    </div>
  )
}

export default Tooltip

import React, { useState, forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { EyeCloseIcon, EyeIcon } from '@/svg'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  icon?: string
  error?: any
  checked?: boolean
}

const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  icon,
  error,
  checked,
  required,
  ...props
}, ref) => {
  const [eyeOn, setEyeOn] = useState(false)
  const [fieldType, setFieldType] = useState(props.type)

  const toggleEyeOn = () => {
    setEyeOn(!eyeOn)
    setFieldType(eyeOn ? 'password' : 'text')
  }

  return (
    <>
      <div className="relative mb-5 w-full">
        {label && (
          <label className="mb-1 flex text-sm font-medium leading-none text-gray-700">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}

        <input
          {...props}
          ref={ref}
          type={fieldType}
          className={`min-h-10 w-full rounded-md border bg-gray-100 px-3 py-2 text-black placeholder-gray-500 focus:border-gray-400 ${props.type === 'password' && 'pr-10'} ${props.className} ${error ? 'border-red-500 outline-red-500' : 'border-transparent'} `}
          checked={checked}
        />

        {icon && (
          <img
            src={icon}
            alt="Icon"
            className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform"
          />
        )}

        {fieldType === 'password' && (
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 transform text-gray-500 hover:text-gray-700"
            onClick={toggleEyeOn}
          >
            {eyeOn ? <EyeCloseIcon className="w-5" /> : <EyeIcon className="w-5" />}
          </button>
        )}

        {error && <p className="absolute mt-0.5 text-[11px] leading-none text-red-500">{error}</p>}
      </div>
    </>
  )
})

// Display name for better debugging
Input.displayName = 'Input'

export default Input
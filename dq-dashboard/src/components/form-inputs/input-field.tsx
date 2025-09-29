import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { EyeCloseIcon, EyeIcon } from '@/svg'

interface InputFieldProps {
  name: string
  type?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void
  value?: string
  label?: string
  placeholder?: string
  required?: boolean
  className?: string
  icon?: string
  error?: any
  checked?: boolean
  id?: string
}

const InputField: React.FC<InputFieldProps> = ({
  name,
  type = 'text',
  onChange,
  onBlur,
  value,
  label,
  placeholder = 'Enter here',
  required = false,
  className = '',
  icon = '',
  error,
  checked,
  id,
  onFocus,
  ...props
}) => {
  const [eyeOn, setEyeOn] = useState(false)
  const [fieldType, setFieldType] = useState(type)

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
          type={fieldType}
          name={name}
          placeholder={placeholder}
          value={value ?? ''}
          onBlur={onBlur}
          onChange={onChange}
          className={`min-h-10 w-full rounded-md border bg-gray-100 px-3 py-2 text-black placeholder-gray-500 focus:border-gray-400 focus:outline-none ${type === 'password' && 'pr-10'} ${className} ${error ? 'border-red-500' : 'border-transparent'} `}
          checked={checked}
          id={id}
          onFocus={onFocus}
        />

        {icon && (
          <img
            src={icon}
            alt="Icon"
            className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform"
          />
        )}

        {type === 'password' && (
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
}

export default InputField

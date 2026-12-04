import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import './Dropdown.css'

export type DropdownOption<T extends string> = {
  value: T
  label: string
}

export type DropdownProps<T extends string> = {
  label: string
  value: T
  options: readonly DropdownOption<T>[]
  onChange: (value: T) => void
}

function Dropdown<T extends string>({
  label,
  value,
  options,
  onChange,
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false)
  const triggerId = useId()
  const labelId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    if (!open) {
      return
    }

    function handleMouseDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleMouseDown)
    return () => {
      document.removeEventListener('mousedown', handleMouseDown)
    }
  }, [open])

  useEffect(() => {
    if (!open) {
      return
    }

    const selectedIndex = options.findIndex((option) => option.value === value)
    const targetIndex = selectedIndex >= 0 ? selectedIndex : 0
    optionRefs.current[targetIndex]?.focus()
  }, [open, options, value])

  function handleTriggerKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      setOpen(true)
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  function handleOptionKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      optionRefs.current[(index + 1) % options.length]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      optionRefs.current[(index - 1 + options.length) % options.length]?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      optionRefs.current[0]?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      optionRefs.current[options.length - 1]?.focus()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
      triggerRef.current?.focus()
    } else if (e.key === 'Tab') {
      setOpen(false)
    }
  }

  function handleSelect(nextValue: T) {
    onChange(nextValue)
    setOpen(false)
    triggerRef.current?.focus()
  }

  const selectedOption = options.find((option) => option.value === value)
  const selectedLabel = selectedOption?.label ?? ''

  return (
    <div className="dropdown-field">
      <label id={labelId} htmlFor={triggerId} className="dropdown-label">
        {label}
      </label>
      <div className="dropdown-wrapper" ref={containerRef}>
        <button
          id={triggerId}
          ref={triggerRef}
          type="button"
          className="dropdown-trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={`${labelId} ${triggerId}`}
          onClick={() => setOpen((prev) => !prev)}
          onKeyDown={handleTriggerKeyDown}
        >
          <span>{selectedLabel}</span>
          <svg
            className="dropdown-chevron"
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        {open && (
          <div className="dropdown-menu" role="listbox" aria-labelledby={labelId}>
            {options.map((option, index) => (
              <button
                key={option.value}
                ref={(el) => {
                  optionRefs.current[index] = el
                }}
                type="button"
                role="option"
                aria-selected={option.value === value}
                className={
                  option.value === value
                    ? 'dropdown-option selected'
                    : 'dropdown-option'
                }
                onClick={() => handleSelect(option.value)}
                onKeyDown={(e) => handleOptionKeyDown(e, index)}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dropdown

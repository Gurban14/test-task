import { useRef, useLayoutEffect, useState } from 'react'

interface NumberInputProps {
  value: number
  onChange: (value: number) => void
  id?: string
}

const MIN_WIDTH = 72

function toDisplay(num: number): string {
  if (!num) return ''
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

export default function NumberInput({ value, onChange, id }: NumberInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const sizerRef = useRef<HTMLSpanElement>(null)
  const [width, setWidth] = useState(MIN_WIDTH)
  const pendingCursor = useRef<number | null>(null)

  const displayValue = toDisplay(value)

  useLayoutEffect(() => {
    if (sizerRef.current) {
      setWidth(Math.max(MIN_WIDTH, sizerRef.current.offsetWidth))
    }
    if (pendingCursor.current !== null && inputRef.current) {
      inputRef.current.setSelectionRange(pendingCursor.current, pendingCursor.current)
      pendingCursor.current = null
    }
  })

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { value: raw, selectionStart } = e.target
    const cursorPos = selectionStart ?? raw.length
    const digitsBeforeCursor = raw.slice(0, cursorPos).replace(/\D/g, '').length

    const digits = raw.replace(/\D/g, '')
    const num = digits ? parseInt(digits, 10) : 0

    const formatted = toDisplay(num)
    let digitsSeen = 0
    let newCursor = formatted.length
    for (let i = 0; i < formatted.length; i++) {
      if (/\d/.test(formatted[i])) {
        digitsSeen++
        if (digitsSeen === digitsBeforeCursor) {
          newCursor = i + 1
          break
        }
      }
    }
    pendingCursor.current = newCursor

    onChange(num)
  }

  return (
    <span className="relative inline-block">
      <span
        ref={sizerRef}
        aria-hidden="true"
        className="invisible absolute whitespace-pre text-lg px-2"
      >
        {displayValue || '0'}
      </span>
      <input
        ref={inputRef}
        id={id}
        type="text"
        inputMode="numeric"
        value={displayValue}
        onChange={handleChange}
        placeholder="0"
        style={{ width }}
        className="border border-gray-300 rounded px-2 py-1 text-lg outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition"
      />
    </span>
  )
}

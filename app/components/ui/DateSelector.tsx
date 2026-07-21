// components/DateSelector.tsx
'use client'

import React, { useState } from 'react'
import { DayPicker } from 'react-day-picker'
import { format, parseISO } from 'date-fns'
import { ChevronDown } from 'lucide-react'
import 'react-day-picker/dist/style.css'

interface DateSelectorProps {
  label: string
  selectedDateString: string | null 
  onSelect: (dateString: string) => void
}

export default function DateSelector({ label, selectedDateString, onSelect }: DateSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)

  const dateObject = selectedDateString ? parseISO(selectedDateString) : undefined

  return (
    <div className="relative pb-4 md:pb-0 md:pr-4">
      <p className="uppercase text-xs text-[#8C8C8C] font-semibold tracking-wider mb-1">{label}</p>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-baseline gap-2 cursor-pointer outline-none"
      >
        <span className="text-3xl font-semibold">
          {dateObject ? format(dateObject, 'dd') : '--'}
        </span>
        <span className="text-[#8C8C8C]">
          {dateObject ? format(dateObject, 'MMM') : '---'}
        </span>
        <ChevronDown className="w-3 h-3 text-[#8C8C8C]" />
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 z-50 bg-white p-4 shadow-xl rounded-md border border-gray-100">
          <DayPicker
            mode="single"
            selected={dateObject}
            onSelect={(date) => {
              if (date) {
                onSelect(format(date, 'yyyy-MM-dd'))
              }
              setIsOpen(false)
            }}
          />
        </div>
      )}
    </div>
  )
}
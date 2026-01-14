import { useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendarDays } from '@fortawesome/free-regular-svg-icons'

export default function DateFilter() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState('Today - Nov 4, 2025')
  const [currentMonth, setCurrentMonth] = useState(new Date(2023, 7, 1)) // August 2023
  const [selectedDay, setSelectedDay] = useState(10)

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    // Empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    // Days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i)
    }
    return days
  }

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  const handleDayClick = (day: number | null) => {
    if (day !== null) {
      setSelectedDay(day)
      const dateStr = `${monthNames[currentMonth.getMonth()]} ${day}, ${currentMonth.getFullYear()}`
      setSelectedDate(dateStr)
      setIsOpen(false)
    }
  }

  const days = getDaysInMonth(currentMonth)

  return (
    <div className="relative">
        {/* Filter Button - Pill shaped with rounded corners */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-300 font-medium text-black hover:bg-gray-50 transition-colors shadow-sm w-full sm:w-auto"
          style={{ borderRadius: '16px' }}
        >
          {/* Left Icon Container - Square with rounded corners */}
          <div className="flex-shrink-0 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#FEDCD6', width: '48px', height: '48px' }}>
            <FontAwesomeIcon 
              icon={faCalendarDays} 
              className="w-6 h-6" 
              style={{ color: '#F94F33' }}
            />
          </div>
          {/* Middle Text Section - Two lines stacked */}
          <div className="flex flex-col items-start flex-1 min-w-0">
            <span className="font-bold text-black" style={{ fontSize: '16px' }}>Filter Periode</span>
            <span className="font-normal text-black" style={{ fontSize: '14px' }}>{selectedDate}</span>
          </div>
          {/* Right Arrow Icon */}
          <ChevronDown className="w-5 h-5 flex-shrink-0 text-black" />
        </button>

      {/* Calendar Popup */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-50 w-[280px]">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-3">
              <button
                onClick={handlePrevMonth}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              </button>
              <h3 className="text-base font-semibold text-gray-900">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </h3>
              <button
                onClick={handleNextMonth}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Days of Week */}
            <div className="grid grid-cols-7 gap-0.5 mb-1">
              {daysOfWeek.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-gray-600 py-1.5"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-0.5">
              {days.map((day, index) => (
                <button
                  key={index}
                  onClick={() => handleDayClick(day)}
                  disabled={day === null}
                  className={`
                    w-9 h-9 rounded-lg text-xs font-medium transition-colors flex items-center justify-center
                    ${day === null ? 'cursor-default' : 'hover:bg-gray-100'}
                    ${
                      day === selectedDay && currentMonth.getMonth() === 7 && currentMonth.getFullYear() === 2023
                        ? 'text-white hover:opacity-90'
                        : day !== null
                        ? 'text-gray-700'
                        : ''
                    }
                  `}
                  style={
                    day === selectedDay && currentMonth.getMonth() === 7 && currentMonth.getFullYear() === 2023
                      ? { backgroundColor: '#FF6B35' }
                      : undefined
                  }
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

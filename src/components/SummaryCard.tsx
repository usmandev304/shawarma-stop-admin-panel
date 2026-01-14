import { ReactNode } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUp, faArrowDown } from '@fortawesome/free-solid-svg-icons'

interface SummaryCardProps {
  title: string
  value: string | number
  change: string
  changeType: 'positive' | 'negative' | 'neutral'
  icon: ReactNode
  iconColor: string
}

export default function SummaryCard({
  title,
  value,
  change,
  changeType,
  icon,
  iconColor,
}: SummaryCardProps) {
  // For canceled orders, increase is bad (red up arrow), for revenue/others, increase is good (green up arrow)
  // Both show up arrow when there's an increase, but color indicates good/bad
  const showUpArrow = changeType === 'positive' || title === 'Canceled Orders'

  const displayValue = typeof value === 'number' ? value.toLocaleString() : value

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full p-4 sm:p-6 max-[1440px]:sm:p-4 [1441px]:sm:p-6">
      <div className="flex items-center justify-between gap-4 h-full max-[1025px]:flex-col max-[1025px]:items-center [1026px]:flex-row [1026px]:items-center">
        {/* Left side - Content */}
        <div className="flex-1 min-w-0 max-[1025px]:text-center [1026px]:text-left">
          {/* Title at top */}
          <h3 className="text-[18px] font-semibold text-black mb-2">{title}</h3>
          
          {/* Change indicator below title with circular arrow icon */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
              changeType === 'positive' 
                ? 'bg-green-100' 
                : changeType === 'negative' 
                ? 'bg-red-100' 
                : 'bg-gray-100'
            }`}>
              {showUpArrow ? (
                <FontAwesomeIcon icon={faArrowUp} className="w-2.5 h-2.5" style={{ 
                  color: changeType === 'positive' ? '#16A34A' : '#DC2626' 
                }} />
              ) : (
                <FontAwesomeIcon icon={faArrowDown} className="w-2.5 h-2.5" style={{ 
                  color: changeType === 'negative' ? '#DC2626' : '#16A34A' 
                }} />
              )}
            </div>
            <span className="text-[12px] font-normal" style={{ color: '#979797' }}>{change}</span>
          </div>
          
          {/* Value below change indicator */}
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{displayValue}</p>
        </div>
        
        {/* Right side - Icon */}
        <div className={`rounded-lg ${iconColor} flex-shrink-0 flex items-center justify-center w-[80px] h-[80px] max-[1440px]:w-[50px] max-[1440px]:h-[50px] max-[1025px]:w-[80px] max-[1025px]:h-[80px] max-[1025px]:order-first [1026px]:order-last`}>
          {icon}
        </div>
      </div>
    </div>
  )
}

import { useEffect } from 'react'

interface EarningsOverviewProps {
  data: { day: string; earning: number; refund: number }[]
}

export default function EarningsOverview({ data }: EarningsOverviewProps) {
  useEffect(() => {
    // Add animation keyframes if not already added
    if (!document.getElementById('slideUpAnimation')) {
      const style = document.createElement('style')
      style.id = 'slideUpAnimation'
      style.textContent = `
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `
      document.head.appendChild(style)
    }
  }, [])
  const maxValue = Math.max(
    ...data.map(d => Math.max(d.earning, d.refund))
  )

  const getBarHeight = (value: number) => {
    if (maxValue === 0) return 0
    return (value / maxValue) * 100
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="mb-6">
        <h2 className="text-gray-900 mb-1" style={{ fontSize: '40px', fontWeight: 500 }}>Earnings Overview</h2>
        <p className="text-gray-600" style={{ fontSize: '20px', fontWeight: 400, color: '#979797' }}>Daily earning vs refunds for this week</p>
      </div>

      {/* Legend */}
      <div className="flex justify-end gap-4 mb-6">
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg">
          <div className="w-5 h-5 rounded" style={{ backgroundColor: '#F94F33' }}></div>
          <span className="text-gray-700" style={{ fontSize: '20px', fontWeight: 500 }}>Earning</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg">
          <div className="w-5 h-5 rounded bg-gray-300"></div>
          <span className="text-gray-700" style={{ fontSize: '20px', fontWeight: 500 }}>Refund</span>
        </div>
      </div>

      {/* Chart */}
      <div className="flex items-end justify-between gap-2 h-64">
        {data.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full flex items-end justify-center gap-1 h-full">
              {/* Earning Bar */}
              <div
                className="flex-1 rounded-t"
                style={{
                  height: `${getBarHeight(item.earning)}%`,
                  backgroundColor: '#F94F33',
                  minHeight: item.earning > 0 ? '4px' : '0',
                  animation: `slideUp 0.8s ease-out ${index * 0.1}s both`,
                  transformOrigin: 'bottom',
                }}
              ></div>
              {/* Refund Bar */}
              <div
                className="flex-1 rounded-t"
                style={{
                  height: `${getBarHeight(item.refund)}%`,
                  backgroundColor: '#D1D5DB',
                  minHeight: item.refund > 0 ? '4px' : '0',
                  animation: `slideUp 0.8s ease-out ${index * 0.1 + 0.05}s both`,
                  transformOrigin: 'bottom',
                }}
              ></div>
            </div>
            {/* Day Label */}
            <span className="mt-2" style={{ fontSize: '24px', fontWeight: 400, color: '#979797' }}>{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  )
}


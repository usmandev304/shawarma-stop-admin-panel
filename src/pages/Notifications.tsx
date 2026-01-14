import { Bell } from 'lucide-react'

interface NotificationItem {
  id: number
  title: string
  message: string
  timeAgo: string
  isNew?: boolean
}

const dummyNotifications: NotificationItem[] = [
  {
    id: 1,
    title: 'Order Out for Delivery!',
    message:
      'Thanks for ordering! Your delicious meal is being prepared and will be on its way soon.',
    timeAgo: '2 minutes ago',
    isNew: true
  },
  {
    id: 2,
    title: 'Order Out for Delivery!',
    message:
      'Thanks for ordering! Your delicious meal is being prepared and will be on its way soon.',
    timeAgo: '2 minutes ago',
    isNew: true
  },
  {
    id: 3,
    title: 'Order Out for Delivery!',
    message:
      'Thanks for ordering! Your delicious meal is being prepared and will be on its way soon.',
    timeAgo: '2 minutes ago'
  },
  {
    id: 4,
    title: 'Order Out for Delivery!',
    message:
      'Thanks for ordering! Your delicious meal is being prepared and will be on its way soon.',
    timeAgo: '2 minutes ago'
  }
]

export default function Notifications() {
  // In a real app, you would load these from context or API
  const notifications = dummyNotifications

  return (
    <div className="notifications-page min-h-screen bg-white px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1
            className="leading-tight"
            style={{
              fontFamily:
                'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
              fontSize: '40px',
              fontWeight: 500
            }}
          >
            Notifications
          </h1>
          <p
            className="mt-1 notifications-subtitle"
            style={{
              fontFamily:
                'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
              fontSize: '20px',
              fontWeight: 400,
              color: '#979797'
            }}
          >
            All type of notification you will see here
          </p>
        </div>
        <button
          className="px-4 py-2 rounded-lg border mark-all-btn"
          style={{
            borderColor: '#F94F33',
            color: '#F94F33',
            fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
            fontSize: '21.37px',
            fontWeight: 500
          }}
        >
          Mark all read
        </button>
      </div>

      <div className="bg-white">
        <div className="max-h-[520px] overflow-y-auto custom-scrollbar">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4 px-4 sm:px-6 py-4"
            >
              <div className="flex flex-1 min-w-0 gap-3 sm:gap-4 items-start flex-col sm:flex-row">
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center mb-[10px] sm:mb-0"
                  style={{ backgroundColor: '#F4F7F2' }}
                >
                  <Bell className="w-5 h-5" style={{ color: '#F94F33' }} />
                </div>
                <div className="flex-1 min-w-0">
                <div
                  className="mb-1 leading-snug"
                  style={{
                    fontFamily:
                      'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                    fontSize: '20px',
                    fontWeight: 600
                  }}
                >
                  {notification.title}
                </div>
                <p
                  className="mb-1 leading-snug"
                  style={{
                    fontFamily:
                      'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                    fontSize: '20px',
                    fontWeight: 400,
                    color: '#7B7B7B'
                  }}
                >
                  {notification.message}
                </p>
                  <div
                    style={{
                      fontFamily:
                        'Gabarito, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: '20px',
                      fontWeight: 600,
                      color: '#7B7B7B'
                    }}
                  >
                    {notification.timeAgo}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 self-start sm:self-center mt-[10px] sm:mt-0">
                {notification.isNew && (
                  <button
                    className="px-4 py-2 rounded-md notification-action-btn"
                    style={{
                      backgroundColor: '#F94F33',
                      color: '#FFFFFF',
                      fontFamily:
                        'Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: '13.6px',
                      fontWeight: 600
                    }}
                  >
                    New
                  </button>
                )}
                <button
                  className="px-4 py-2 rounded-md border notification-action-btn"
                  style={{
                    borderColor: '#F94F33',
                    color: '#F94F33',
                    fontFamily:
                      'Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                    fontSize: '13.6px',
                    fontWeight: 600
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}



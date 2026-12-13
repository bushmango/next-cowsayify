import { WrenchScrewdriverIcon } from '@heroicons/react/24/outline'
import { maintenanceMessage, showMaintenanceBanner } from './siteStatus'

export const MaintenanceBanner = () => {
  if (!showMaintenanceBanner) {
    return null
  }
  return (
    <div
      role='status'
      className='bg-amber-100 border-b border-amber-300 text-amber-900 dark:bg-amber-900/40 dark:border-amber-700 dark:text-amber-100'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-start gap-3 text-sm'>
        <WrenchScrewdriverIcon
          className='h-5 w-5 flex-shrink-0 mt-0.5'
          aria-hidden='true'
        />
        <p>{maintenanceMessage}</p>
      </div>
    </div>
  )
}

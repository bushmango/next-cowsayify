import { ExclamationTriangleIcon } from '@heroicons/react/24/outline'

export const FriendlyError = (props: {
  message: string
  onRetry?: () => void
}) => {
  return (
    <div
      role='alert'
      className='my-4 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-800 dark:bg-red-900/30 dark:text-red-200'
    >
      <div className='flex items-start gap-3'>
        <ExclamationTriangleIcon
          className='h-5 w-5 flex-shrink-0 mt-0.5'
          aria-hidden='true'
        />
        <div className='flex-1'>
          <p>{props.message}</p>
          {props.onRetry && (
            <button
              type='button'
              onClick={props.onRetry}
              className='mt-2 font-medium underline hover:no-underline'
            >
              Try again
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

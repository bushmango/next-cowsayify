import Link from 'next/link'
import { CowsayifyLayout } from '../components/cowsayify/CowsayifyLayout'
import { DisplayCow } from '../components/cowsayify/DisplayCow'

export default function NotFoundPage() {
  return (
    <CowsayifyLayout
      title='Cow not found'
      description="This cow wandered off. Let's get you back to the herd."
      noIndex
    >
      <DisplayCow
        options={{ text: '404 cow not found!', action: 'say', d: true } as any}
      />
      <p className='text-center mt-6'>
        <Link
          href='/'
          className='text-indigo-600 dark:text-indigo-400 underline'
        >
          Make the cow say something new
        </Link>
      </p>
    </CowsayifyLayout>
  )
}

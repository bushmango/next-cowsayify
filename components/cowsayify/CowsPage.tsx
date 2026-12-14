import { useAtom } from 'jotai'
import Link from 'next/link'
import { H1, Subheader } from '../../next-core/form2/typography/Headers'
import { cowGroupLabels, cowLabel, groupCows } from '../state/cowGroups'
import { cowListAtom } from './CowListLoader'
import { CowsayifyLayout } from './CowsayifyLayout'
import { DisplayCow } from './DisplayCow'
import { Loader } from './Loader'

export const CowsPage = () => {
  return (
    <CowsayifyLayout
      title='Cows'
      description='Meet the herd: every cow, dragon, koala and friend you can use in Cowsayify.'
      path='/cows'
    >
      <Cows />
    </CowsayifyLayout>
  )
}

const CowCard = (props: { name: string }) => {
  const { name } = props
  const label = cowLabel(name)
  return (
    <div className='flex max-w-full flex-col gap-2 rounded-xl bg-white p-3 shadow dark:bg-slate-700'>
      {/* The cow sits at the bottom so cows in a row share a floor */}
      <div className='flex flex-1 flex-col justify-end'>
        <DisplayCow
          variant='card'
          options={{ text: label, f: name, action: 'say' }}
        />
      </div>
      <Link
        href={'/?cow=' + encodeURIComponent(name)}
        className='text-sm font-medium text-indigo-600 hover:text-indigo-500 hover:underline dark:text-indigo-300 dark:hover:text-indigo-200'
      >
        Make this {name === 'default' ? 'cow' : label.toLowerCase()} say
        something →
      </Link>
    </div>
  )
}

const CowGroup = (props: { title: string; blurb: string; cows: string[] }) => (
  <section className='mt-10'>
    <h2 className='text-2xl font-bold text-gray-900 dark:text-gray-100'>
      {props.title}
    </h2>
    <p className='mb-6 text-sm text-gray-600 dark:text-gray-300'>
      {props.blurb}
    </p>
    {/* Cards size to their cow, so small cows share a row */}
    <div className='flex flex-wrap items-stretch gap-4'>
      {props.cows.map((c) => (
        <CowCard key={c} name={c} />
      ))}
    </div>
  </section>
)

export const Cows = () => {
  let [cowList] = useAtom(cowListAtom)
  if (cowList.length < 1) {
    return <Loader />
  }
  const { standard, extended } = groupCows(cowList)

  return (
    <div>
      <H1>Cows</H1>
      <Subheader>These are the 'cows' you can use with cowsayify</Subheader>
      <CowGroup
        title={cowGroupLabels.standard}
        blurb='Classic cows, and a few friends drawn the same way.'
        cows={standard}
      />
      <CowGroup
        title={cowGroupLabels.extended}
        blurb='Frogs, dragons, koalas and the rest of the extended herd.'
        cows={extended}
      />
    </div>
  )
}

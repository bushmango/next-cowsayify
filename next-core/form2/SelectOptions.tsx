/* This example requires Tailwind CSS v2.0+ */
import { Listbox, Transition } from '@headlessui/react'
import {
  CheckIcon,
  ChevronUpDownIcon as SelectorIcon,
} from '@heroicons/react/20/solid'
import { Fragment } from 'react'
import { classNames } from './classNames'

export interface ISelectOption {
  value: string
  label?: string
  // Optional heading; a new heading shows wherever the group changes
  group?: string
}

export function SelectOptions(props: {
  label: string
  options: ISelectOption[]
  selected: string
  onChange: (newValue: string) => void
}) {
  const selectedOption = props.options.find(
    (c) => c.value === props.selected,
  ) || { value: '', label: 'X.X' }

  return (
    <Listbox value={props.selected} onChange={props.onChange}>
      {({ open }) => (
        <>
          <Listbox.Label className='block text-sm font-medium text-gray-700 dark:text-gray-300'>
            {props.label}
          </Listbox.Label>
          <div className='mt-1 relative'>
            <Listbox.Button className='bg-white relative w-full border border-gray-300 rounded-md shadow-sm pl-3 pr-10 py-2 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:bg-gray-800'>
              <span className='block truncate'>
                {selectedOption.label || selectedOption.value}
              </span>
              <span className='absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none'>
                <SelectorIcon
                  className='h-5 w-5 text-gray-400'
                  aria-hidden='true'
                />
              </span>
            </Listbox.Button>

            <Transition
              show={open}
              as={Fragment}
              leave='transition ease-in duration-100'
              leaveFrom='opacity-100'
              leaveTo='opacity-0'
            >
              <Listbox.Options className='absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm dark:bg-gray-800'>
                {props.options.map((option, idx) => (
                  <Fragment key={option.value}>
                  {option.group &&
                    option.group !== props.options[idx - 1]?.group && (
                      <li
                        role='presentation'
                        className='sticky top-0 z-10 bg-gray-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                      >
                        {option.group}
                      </li>
                    )}
                  <Listbox.Option
                    key={option.value}
                    className={({ active }) =>
                      classNames(
                        active
                          ? 'text-white bg-indigo-600'
                          : 'text-gray-900 dark:text-gray-400',
                        'cursor-default select-none relative py-2 pl-3 pr-9',
                      )
                    }
                    value={option.value}
                  >
                    {({ selected, active }) => (
                      <>
                        <span
                          className={classNames(
                            selected ? 'font-semibold' : 'font-normal',
                            'block truncate',
                          )}
                        >
                          {option.label || option.value}
                        </span>

                        {selected ? (
                          <span
                            className={classNames(
                              active ? 'text-white' : 'text-indigo-600',
                              'absolute inset-y-0 right-0 flex items-center pr-4',
                            )}
                          >
                            <CheckIcon className='h-5 w-5' aria-hidden='true' />
                          </span>
                        ) : null}
                      </>
                    )}
                  </Listbox.Option>
                  </Fragment>
                ))}
              </Listbox.Options>
            </Transition>
          </div>
        </>
      )}
    </Listbox>
  )
}

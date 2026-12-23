/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { romeImage } from '@/components/rome/crew'
import { Skeleton } from '@/components/ui/skeleton'
import { useSystemConfig } from '@/hooks/use-system-config'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { systemName, logo, loading } = useSystemConfig()

  return (
    <div className='relative grid min-h-svh max-w-none lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]'>
      <Link
        to='/'
        className='absolute top-4 left-4 z-10 flex items-center gap-2 transition-opacity hover:opacity-80 sm:top-8 sm:left-8'
      >
        <div className='relative h-8 w-8'>
          {loading ? (
            <Skeleton className='absolute inset-0 rounded-full' />
          ) : (
            <img
              src={logo}
              alt={t('Logo')}
              className='h-8 w-8 rounded-full object-cover'
            />
          )}
        </div>
        {loading ? (
          <Skeleton className='h-6 w-24' />
        ) : (
          <h1 className='text-xl font-medium'>{systemName}</h1>
        )}
      </Link>
      <div className='flex flex-col items-center justify-center gap-4 px-5 pt-20 lg:pt-8'>
        <p className='rome-title text-center text-[clamp(2rem,4.4vw,4rem)] leading-tight'>
          {t('All roads lead to models')}
        </p>
        <picture>
          <source media='(max-width: 767px)' srcSet={romeImage('trio_m')} />
          <img
            src={romeImage('trio')}
            alt=''
            className='max-h-[30svh] w-full object-contain lg:max-h-[60svh]'
          />
        </picture>
      </div>
      <div className='flex items-center justify-center px-4 py-6'>
        <div className='rome-glass mx-auto flex w-full max-w-[460px] flex-col justify-center space-y-2 rounded-[32px] px-5 py-7 sm:p-8'>
          {children}
        </div>
      </div>
    </div>
  )
}

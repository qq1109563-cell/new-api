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

import { ROME_PARADE, romeImage } from '@/components/rome/crew'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface RomeHeroProps {
  isAuthenticated?: boolean
}

function ParadeRow(props: { duplicate?: boolean }) {
  const { t } = useTranslation()
  return (
    <div
      aria-hidden={props.duplicate}
      className={cn(
        'flex shrink-0 gap-1 pr-1 lg:w-full lg:justify-between lg:gap-0 lg:pr-0',
        props.duplicate && 'lg:hidden'
      )}
    >
      {ROME_PARADE.map((member, index) => (
        <figure key={member.id} className='text-center'>
          <img
            src={romeImage(`s_${member.id}`)}
            alt=''
            className='rome-bob mx-auto h-32 w-auto max-w-none lg:h-[min(21svh,214px)]'
            style={{ animationDelay: `${-index * 0.55}s` }}
          />
          <figcaption className='mt-1 text-sm font-semibold'>
            {t(member.labelKey)}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function RomeHero(props: RomeHeroProps) {
  const { t } = useTranslation()

  return (
    <section className='relative z-10 flex min-h-svh flex-col overflow-hidden pt-20 lg:pt-24'>
      <div className='mx-auto grid w-full max-w-[1360px] flex-1 items-center gap-4 px-5 md:px-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]'>
        <div className='relative z-10'>
          <h1 className='rome-title text-[clamp(2.9rem,6.2vw,5.5rem)] leading-[1.12]'>
            {t('All roads lead')}
            <br />
            {t('to models')}
          </h1>
          <p className='mt-3 text-base leading-relaxed font-medium md:text-lg'>
            {t('Led by GPT, Claude and DeepSeek.')}
            <br />
            {t('One API for the models you use.')}
          </p>
          <div className='mt-5 flex flex-wrap items-center gap-3'>
            <Button
              className='h-12 rounded-full px-7 text-base font-semibold shadow-lg'
              render={
                <Link to={props.isAuthenticated ? '/dashboard' : '/sign-in'} />
              }
            >
              {t('Set off for Rome')}
            </Button>
            <Button
              variant='outline'
              className='rome-glass h-12 rounded-full px-6 text-base font-medium'
              render={<Link to='/pricing' />}
            >
              {t('View Pricing')}
            </Button>
          </div>
        </div>
        <picture>
          <source media='(max-width: 767px)' srcSet={romeImage('trio_m')} />
          <img
            src={romeImage('trio')}
            alt={t('Claude, GPT and DeepSeek on a chariot')}
            className='mx-auto max-h-[56svh] w-full object-contain'
          />
        </picture>
      </div>
      <div className='mx-auto w-full max-w-[1360px] overflow-hidden pt-3 pb-4 lg:px-12'>
        <div className='rome-march flex w-max lg:w-full'>
          <ParadeRow />
          <ParadeRow duplicate />
        </div>
      </div>
    </section>
  )
}

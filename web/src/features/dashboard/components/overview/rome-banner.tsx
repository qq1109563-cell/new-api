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
import { useTranslation } from 'react-i18next'

import { ROME_LEADERS, ROME_PARADE, romeImage } from '@/components/rome/crew'
import { useAuthStore } from '@/stores/auth-store'

const CREW = [...ROME_LEADERS, ...ROME_PARADE]

export function RomeBanner() {
  const { t } = useTranslation()
  const user = useAuthStore((state) => state.auth.user)
  const name = user?.display_name || user?.username || ''

  return (
    <div className='rome-glass relative flex min-h-36 flex-col justify-between gap-2 overflow-hidden rounded-3xl px-5 pt-4 sm:px-7 lg:flex-row lg:items-end'>
      <div className='min-w-0 lg:shrink-0 lg:self-center lg:pb-4'>
        <p className='rome-title text-3xl leading-tight'>
          {t('All roads lead to models')}
        </p>
        {name && (
          <p className='text-muted-foreground mt-1 truncate text-sm'>
            {t('Ready to set off, {{name}}?', { name })}
          </p>
        )}
      </div>
      <div
        aria-hidden='true'
        className='flex min-w-0 items-end justify-center pl-8 lg:justify-end'
      >
        {CREW.map((member, index) => (
          <img
            key={member.id}
            src={romeImage(`s_${member.id}`)}
            alt=''
            className='rome-bob -ml-8 h-24 w-auto max-w-none max-sm:nth-[n+6]:hidden lg:h-32'
            style={{ animationDelay: `${-index * 1.1}s` }}
          />
        ))}
      </div>
    </div>
  )
}

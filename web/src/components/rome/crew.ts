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
export type RomeCrewMember = {
  id: string
  /** i18n key */
  labelKey: string
}

export const ROME_LEADERS: RomeCrewMember[] = [
  { id: 'claude', labelKey: 'Claude' },
  { id: 'gpt', labelKey: 'GPT' },
  { id: 'ds', labelKey: 'DeepSeek' },
]

export const ROME_PARADE: RomeCrewMember[] = [
  { id: 'qwen', labelKey: 'Qwen' },
  { id: 'kimi', labelKey: 'Kimi' },
  { id: 'minimax', labelKey: 'MiniMax' },
  { id: 'gemini', labelKey: 'Gemini' },
  { id: 'grok', labelKey: 'Grok' },
  { id: 'glm', labelKey: 'GLM' },
  { id: 'doubao', labelKey: 'Doubao' },
]

export function romeImage(name: string): string {
  return `/rome/${name}.webp`
}

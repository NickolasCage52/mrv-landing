export const fieldRules = {
  'entry.974708087': {
    pattern: /^\p{Zs}*\p{L}+[\p{L}\p{Zs}]*$/u,
    maxLength: 100,
    hint: 'Буквы и пробелы',
  },
  'entry.419870253': {
    pattern: /^[1-9][0-9]{0,2}$/,
    maxLength: 3,
    hint: 'Возраст в полных годах',
  },
  'entry.2129268227': {
    pattern: /^[A-Za-z]{5,32}$/,
    maxLength: 32,
    hint: 'От 5 до 32 английских букв. Знак @ уже добавлен.',
  },
} as const

export type ShortKey = keyof typeof fieldRules
export const telegramKey: ShortKey = 'entry.2129268227'
export const nameKey: ShortKey = 'entry.974708087'
export const ageKey: ShortKey = 'entry.419870253'
export function isShortKey(key: string): key is ShortKey {
  return Object.prototype.hasOwnProperty.call(fieldRules, key)
}

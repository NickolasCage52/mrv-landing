'use server'
import data from './questions.json'

export async function submitApplication(input: FormData) {
  const body = new URLSearchParams({pageHistory:'0', fvv:'1'})
  for (const [i,f] of data.fields.entries()) {
    const raw = input.get(f.key)
    const value = typeof raw === 'string' ? (f.options.length ? raw : raw.trim()) : ''
    const error = 'Проверь ответ на вопрос № ' + (i+1)
    if (!value && !f.required) continue
    if (!value || value.length > 5000 || (f.options.length && !f.options.includes(value))) return error
    if (i === 2 && !/^@[A-Za-z][A-Za-z0-9_]{3,30}[A-Za-z0-9]$/.test(value)) return 'Введи ник Telegram вместе с @.'
    if (i === 1 && !/^[1-9][0-9]{0,2}$/.test(value)) return error
    body.set(f.key,value)
    if (value === '__other_option__' && f.options.length) {
      const key = f.key + '.other_option_response'
      const other = input.get(key)
      if (typeof other !== 'string' || !other.trim() || other.length > 5000) return error
      body.set(key,other.trim())
    }
  }
  const response = await fetch('https://docs.google.com/forms/d/e/1FAIpQLScbjg6fUTrKtaRD2CLnti11dBnONUcxmZAvjdq5jMj2N1ivNQ/formResponse',{
    method:'POST',body,redirect:'error',signal:AbortSignal.timeout(15000),cache:'no-store'
  })
  const html = await response.text()
  if (!response.ok || html.includes('FB_PUBLIC_LOAD_DATA_') && html.includes('id="mG61Hd"') ||
      !html.includes('Благодарю тебя за честные ответы') && !html.includes('class="vHW8K"')) {
    return 'Не получили подтверждение от Google. Ответы остались на странице. Попробуй позже.'
  }
  return ''
}


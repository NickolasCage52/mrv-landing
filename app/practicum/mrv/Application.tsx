'use client'
import {useState, useRef} from 'react'

import data from './questions.json'
import {submitApplication} from './submit'
import s from './page.module.css'

import {ageKey, fieldRules, isShortKey, telegramKey, type ShortKey} from './fieldRules'

function ShortAnswer({fieldKey, required}:{fieldKey:ShortKey; required:boolean}) {
 const rule=fieldRules[fieldKey]
 const telegram=fieldKey===telegramKey
 const age=fieldKey===ageKey
 const [value,setValue]=useState('')
 const [warning,setWarning]=useState('')
 const allowed=telegram?/^[A-Za-z]*$/:age?/^[0-9]*$/:/^[\p{L}\p{Zs}]*$/u
 const control=<input name={fieldKey} required={required} value={value}
   pattern={rule.pattern.source} title={rule.hint}
   aria-labelledby={fieldKey} aria-describedby={warning ? fieldKey+'-hint' : undefined}
   inputMode={age?'numeric':'text'} autoCapitalize={telegram?'none':undefined}
   autoComplete={telegram?'off':age?'off':'given-name'} spellCheck={false}
   placeholder={telegram?'username':age?'Возраст':'Имя'}
   onChange={event=>{
     const typed=event.currentTarget.value
     const next=telegram ? typed.trim().replace(/^@/,'').trimStart() : age ? typed.trim() : typed
     if(!allowed.test(next)||next.length>rule.maxLength){
       setWarning(telegram?'Нужны только английские буквы.':age?'Введи до трёх цифр.':'В имени допустимы буквы и пробелы.')
       return
     }
     setValue(next)
     setWarning('')
   }}/>
 return <>
   {telegram?<label className={s.telegramField}><span aria-hidden="true">@</span>{control}</label>:control}
   {warning && <small id={fieldKey+'-hint'} role="status">{warning}</small>}
 </>
}

function Question({i}:{i:number}) {
 const f=data.fields[i]
 const [other,setOther]=useState(false)
 const props={name:f.key,required:f.required,maxLength:5000,'aria-labelledby':f.key}
 return <fieldset>
  <legend id={f.key}><b>{String(i+1).padStart(2,'0')}</b> {f.title}{!f.required && <em>По желанию</em>}</legend>
  {isShortKey(f.key) ? <ShortAnswer fieldKey={f.key} required={f.required}/> :
   f.type===1 ? <textarea {...props} rows={3}/> :
   <div className={f.type===5?s.scale:s.choices}>{f.options.map(o=><label key={o}>
    <input type="radio" name={f.key} required={f.required} value={o} onChange={()=>setOther(o==='__other_option__')}/>
    {o==='__other_option__'?'Другое':o}
   </label>)}</div>}
  {f.options.includes('__other_option__') && <input hidden={!other} disabled={!other} required={other} pattern=".*\S.*" maxLength={5000} aria-label="Свой вариант" placeholder="Свой вариант" name={f.key+'.other_option_response'}/>}
 </fieldset>
}
export default function Application({managerHandle}:{managerHandle?:string}){
 const manager=(managerHandle||'').trim().replace(/^@/,'')
 const managerUrl=/^[A-Za-z0-9_]{5,32}$/.test(manager) ? 'https://t.me/'+manager+'?text='+encodeURIComponent('Привет! Я заполнил анкету MRV.') : undefined
 const [state,setState]=useState('idle')
 const busy=useRef(false)
 return <>
 <section id="apply" className={s.application}>
 {state==='done'?<div role="status" ref={el=>{el?.scrollIntoView()}}><h2>Анкета отправлена</h2><p>Спасибо! Мы свяжемся с тобой в Telegram по нику из анкеты.</p>{managerUrl && <a href={managerUrl}>Написать менеджеру Влада в Telegram ↗</a>}</div>:<>
 <h2>Заполни анкету MRV</h2><p>Мы с Владом прочитаем ответы и расскажем, как проходит обучение и сколько оно стоит. Задашь вопросы и решишь, подходит ли тебе формат. Заявка ни к чему не обязывает.</p><p>12 вопросов · 3–5 минут. Три вопроса можно пропустить.</p>
 <form method="post" onSubmit={async e=>{
   e.preventDefault()
   if(busy.current)return
   busy.current=true
   const answers=new FormData(e.currentTarget)
   setState('pending')
   try{setState(await submitApplication(answers)||'done')}
   catch{setState('Не удалось подтвердить отправку. Ответы остались на странице. Проверь соединение.')}
   finally{busy.current=false}
 }}>
 <div inert={state==='pending'}>{data.fields.map((f,i)=><Question key={f.key} i={i}/>)}</div>
 <p>Ответы сохраняются в Google Forms. Напишем тебе в Telegram, чтобы обсудить программу.</p>
 <button disabled={state==='pending'}>{state==='pending'?'Отправляем…':'Отправить анкету'}</button>
 {state!=='pending'&&state!=='idle'&&<p role="alert">{state}</p>}
 </form></>}
 </section></>
}




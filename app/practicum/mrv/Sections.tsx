import Highlights from './Highlights'
import css from './page.module.css'
import copy from './formCopy.json'
import media from './media.module.css'
import Screenshot from './Screenshot'

const students = [
  {name:'Альберт', age:24,  result:'420 000 ₽', period:'заказов за три месяца', story:'Первый заказ Альберт взял через две недели личной работы. Сделка была на 240 000 ₽. Среди его проектов — сервис поиска сотрудников для общепита и сайт ивент-агентства.', portrait:'slide-48', projects:[{amount:'240 000 ₽', title:'Сервис поиска сотрудников для общепита', screens:['slide-41']},{amount:'85 000 ₽',title:'Сайт ивент-агентства Альберта',screens:['slide-52']}]},
  {name:'Никита', age:16,  result:'150 000 ₽', period:'за два лендинга', story:'На третий день обучения Никита продал два сайта для оплаты подписок на ChatGPT и Spotify. Когда понадобилось принимать платежи, он сам разобрался с подключением ещё до того, как мы дошли до этой темы на занятиях.', portrait:'nikita-student', projects:[{amount:'80 000 ₽',title:'Сервис оплаты подписки Spotify',screens:['slide-13']},{amount:'70 000 ₽',title:'Лендинг для оплаты подписки ChatGPT',screens:['slide-16']}]},
  {name:'Глеб', age:23,  result:'130 000 ₽', period:'получил за один проект в агентстве', story:'Глеб получил 130 000 ₽ за работу над DentMetric в агентстве Никиты. Ещё он разработал сайт для онлайн-школы китайского языка, которая помогает поступить в Китай. За три месяца он вырос до проджект-менеджера в агентстве Никиты.', portrait:'story-43', projects:[{amount:'50 000 ₽',title:'Сайт школы китайского языка',screens:['slide-30']},{amount:'130 000 ₽',title:'Работа над DentMetric в агентстве Никиты',screens:['gleb-analytics','gleb-workspace']}]},
]

export function PersonalCases(){
  return students.map(({name,age,result,period,story,portrait,projects})=><section className={css.caseStudy} key={name}>
    <header className={media.profile}>
      <div className={media.identity}><span>Ученики в личной работе</span><h2>{name}, {age} {age===16?'лет':'года'}</h2></div>
      <img loading="lazy" src={'/mrv/'+portrait+'.webp'} alt={name}/>
      <div className={media.caseResult}><strong className={css.amount}>{result}</strong><b>{period}</b>
        <p><Highlights>{story}</Highlights></p></div>
    </header>
    <div className={media.studentWork}>{projects.map(({amount,title,screens})=>
      <figure key={title}>
        <figcaption>{title}<span className={media.priceSticker}>{amount}</span></figcaption>
        <div className={screens.length > 1 ? media.pairedScreens : undefined}>
          {screens.map((file,index)=><Screenshot key={file} file={file}
            alt={screens.length === 1 ? title : title + (index === 0 ? ' · аналитика' : ' · кабинет мастера')}/>)}
        </div>
      </figure>)}</div>
  </section>)
}

const details = [
  "Перед запуском сам проходишь путь клиента. Проверяешь оплату, формы и доступ к данным, показываешь заказчику рабочее демо",
  "Выбираешь компании в своей нише. Находишь конкретную задачу и предлагаешь обсудить её с человеком, который принимает решение",
  "Объясняешь, что изменится для бизнеса. Согласуешь объём работы, цену и предоплату. Когда появляются новые задачи, оцениваешь их отдельно",
  "Задаёшь вопросы на брифе и выясняешь, что стоит за «дорого» или «я подумаю». К концу разговора обе стороны знают следующий шаг",
  "Начинаешь новые переговоры, пока ещё ведёшь текущий проект. После сдачи предлагаешь поддержку или ежемесячное ведение",
]

export function Outcomes(){
  return <section>
    {copy.offer.map(line => <p key={line}><Highlights>{line}</Highlights></p>)}
    <h2 className={media.outcomeTitle}>{copy.outcomeTitle}</h2>
    <div className={css.results}>{copy.outcomes.map((title,index)=>
      <article key={title}><h3>{title}</h3><p><Highlights>{details[index]}</Highlights></p></article>)}</div>
  </section>
}

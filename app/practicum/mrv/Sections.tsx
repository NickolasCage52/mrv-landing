import css from './page.module.css'
import media from './media.module.css'
import Screenshot from './Screenshot'

const students = [
  {name:'Альберт', age:24, amounts:['240 000 ₽','85 000 ₽'], result:'420 000 ₽', period:'заказов за три месяца', story:'Первый заказ Альберт взял через две недели личной работы. Сделка была на 240 000 ₽. Среди его проектов — сервис поиска сотрудников для общепита и сайт ивент-агентства.', images:[['slide-48','Альберт'],['slide-41','Сервис поиска сотрудников для общепита'],['slide-52','Сайт ивент-агентства Альберта']]},
  {name:'Никита', age:16, amounts:['80 000 ₽','70 000 ₽'], result:'150 000 ₽', period:'за два лендинга', story:'На третий день обучения Никита продал два сайта для оплаты подписок на ChatGPT и Spotify. Когда понадобилось принимать платежи, он сам разобрался с подключением ещё до того, как мы дошли до этой темы на занятиях.', images:[['nikita-student','Никита, 16 лет'],['slide-13','Сервис оплаты подписки Spotify'],['slide-16','Лендинг для оплаты подписки ChatGPT']]},
  {name:'Глеб', age:23, amounts:['50 000 ₽','130 000 ₽'], result:'130 000 ₽', period:'получил за один проект в агентстве', story:'Глеб разработал сайт для онлайн-школы китайского языка, которая помогает поступить в Китай. За три месяца он вырос до проджект-менеджера в агентстве Никиты.', images:[['story-43','Глеб'],['slide-30','Проект Глеба для школы китайского языка']]},
]

export function PersonalCases(){
  return students.map(({name,age,result,period,story,images,amounts})=><section className={css.caseStudy} key={name}>
    <header>
      <div className={media.profile}>
        <img loading="lazy" src={'/mrv/'+images[0][0]+'.webp'} alt={images[0][1]}/>
        <div><span>Ученики в личной работе</span><h2>{name}, {age} {age===16?'лет':'года'}</h2></div>
      </div>
      <strong className={css.amount}>{result}</strong><b>{period}</b><p>{story}</p>
      <div className={css.caseAmounts} aria-label="Суммы из кейса">{amounts.map(amount=><span key={amount}>{amount}</span>)}</div>
    </header>
    <div className={media.projects}>{images.slice(1).map(([file,alt])=>
      <figure key={file}><Screenshot file={file} alt={alt}/><figcaption>{alt}</figcaption></figure>)}</div>
  </section>)
}

const results = [
  ['Твёрдый навык разработки','Перед запуском сам проходишь путь клиента. Проверяешь оплату, формы и доступ к данным, показываешь заказчику рабочее демо.'],
  ['Больше клиентов','Выбираешь компании в своей нише. Находишь конкретную задачу и предлагаешь обсудить её с человеком, который принимает решение.'],
  ['Высокий чек на услуги','Объясняешь, что изменится для бизнеса. Согласуешь объём работы, цену и предоплату. Когда появляются новые задачи, оцениваешь их отдельно.'],
  ['Уверенность в переговорах','Задаёшь вопросы на брифе и выясняешь, что стоит за «дорого» или «я подумаю». К концу разговора обе стороны знают следующий шаг.'],
  ['Понятная система роста','Начинаешь новые переговоры, пока ещё ведёшь текущий проект. После сдачи предлагаешь поддержку или ежемесячное ведение.'],
]
export function Outcomes(){
  return <section><h2>Что у тебя может быть через 90 дней</h2><div className={css.results}>{results.map(([title,description])=><article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></section>
}


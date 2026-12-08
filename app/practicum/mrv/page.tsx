import ApplyShortcut from './ApplyShortcut'
import { PersonalCases, Bonuses, Outcomes } from './Sections'
import Image from 'next/image'
import Application from './Application'
import program from './program.json'
import css from './page.module.css'

export const metadata = {
  title: { absolute: 'Morus Remidovski Vibecode — анкета' },
  description: 'Вайбкод, продажи и маркетинг. Три месяца работы с Никитой и Владом.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/practicum/mrv' },
}

const sites = [[29,'Выездная мафия'],[60,'Дайвинг в Нячанге'],[7,'Организация мероприятий'],[44,'Бухгалтерское бюро'],[2,'Продажа бытовок'],[36,'Детейлинг'],[1,'Замена масла на СТО']] as const

const receipts = [
  ['slide-6','37 000 ₽ и 536 ₽'],['receipt-18','7 500 ₽'],['slide-15','13 000 ₽'],
  ['receipt-0','12 500 ₽'],['receipt-59','100 000 ₸'],['slide-31','36 500 ₽'],
  ['receipt-25','500 000 ₸'],['receipt-9','75 000 ₸'],['receipt-64','10 000 ₽'],
] as const
function Picture({id, text}:{id:number;text:string}) {
  return <img src={'/mrv/slide-'+id+'.webp'} loading="lazy" alt={text}/>
}

export default function MRV(){
  return <main className={css.page}>
    <section className={css.hero}>
      <div className={css.brand}><b>MRV</b> Morus Remidovski Vibecode</div>
      <div className={css.intro}>
        <div className={css.faces}><img src="/practicum/nikita.jpg" alt="Никита"/><img src="/mrv/vlad.webp" alt="Влад"/><span>Привет! На связи Влад и Никита 👋</span></div>
        <h1>Выйди на <em>150 000 ₽+</em> на вайбкоде за 3 месяца</h1>
        <p><strong>С кураторами, которые сами разрабатывают и продают проекты.</strong> Пройдёшь путь от первого демо и разговора с заказчиком до оплаты, сдачи и поддержки проекта.</p>
        <a href="#apply">Заполнить анкету ↓</a><small>3 месяца · Группа до 20 человек или личная работа</small>
      </div>
      <Image unoptimized className={css.art} src="/mrv/hero.webp" width={1122} height={1402} alt="Вайбкод, продажи, маркетинг и своё агентство" priority/>
    </section>
    <section><h2>Что ребята сделали за 7 эфиров</h2>
      <p>Участники собрали <b>117 сайтов</b> и взяли проектов примерно на <b>1,7 млн ₽</b>.</p>
      <div className={css.proof}><div><h3>Сайты учеников</h3><div className={css.tiles}>{sites.map(([id,text])=><figure key={id}><Picture id={id} text={text}/><figcaption>{text}</figcaption></figure>)}</div></div>
      <div><h3>Оплаты с практикума</h3><div className={css.payments}>{receipts.map(([file,amount])=><figure key={file}><img loading="lazy" src={'/mrv/'+file+'.webp'} alt={'Сумма на скриншоте: '+amount}/><figcaption>{amount}</figcaption></figure>)}</div></div></div>
    </section>
    <section className={css.split}><div><h2>Многие нас просили, и мы сделали</h2>
      <p>За две недели практикума мы познакомились почти с 300 участниками. Собирали сайты, делились первыми заказами и разбирали, что пошло не так. Потом вы стали писать нам в личку — про консультации, наставничество и продолжение эфиров.</p>
      <p>Так появился MRV. Мы объединили вайбкод, продажи, маркетинг и создание своего агентства. Пригласили спикеров, которые сами работают с заказчиками.</p></div>
      <div className={css.messages}>{[10,17,20,42,55,66,24].map(id=><Picture key={id} id={id} text="Сообщение участника о продолжении практикума"/>)}</div>
    </section>
    <section><h2>Как Влад прошёл этот путь</h2>
      <div className={css.vladLead}><img src="/mrv/vlad.webp" loading="lazy" alt="Влад за работой во время реалити"/><div>
      <p>«Подобную систему я проходил с Никитой во время нашего реалити».</p>
      <p>Влад работал разработчиком в Яндексе. В реалити он впервые попробовал вайбкодинг и начал искать клиентов вместе с Никитой. В четырёх сериях они показали путь от первых разговоров до заказов.</p>
      <strong className={css.amount}>570 000 ₽</strong><b>заказов за 40 дней реалити</b></div></div>
      <div className={css.deals}><article><img src="/mrv/story-51.webp" loading="lazy" alt="Главная страница сервиса недвижимости на Пхукете"/><div><h3>Сервис поиска жилья</h3><b>185 000 ₽</b><p>Первое предложение агентству недвижимости не подошло. Влад уточнил задачу и взял в разработку сервис по типу Airbnb для поиска жилья на Пхукете.</p></div></article>
      <article><Picture id={65} text="Каталог тортов для мероприятий"/><div><h3>Торты для мероприятий</h3><b>270 000 ₽</b><p>Второй проект — сайт для продажи тортов. Покупатель может посмотреть работы кондитера и выбрать торт к своему празднику.</p></div></article></div>
    </section>
    <section className={css.founder}><header><img src="/practicum/nikita.jpg" alt="Никита Морус" loading="lazy"/><div><span>Кейс Никиты Моруса</span><h2>DentMetric</h2><strong className={css.amount}>1 570 000 ₽</strong><p>Итоговая стоимость проекта за 11 месяцев работы.</p></div></header>
      <p>Мы начали с задачи за 15 000 ₽. За 11 месяцев выросли до системы, в которой мастер ведёт свою работу, а компания распределяет заявки от страховых между мастерами. Меня пригласили на международное мероприятие, где представили приложение.</p>
      <div className={css.dentScreens}><figure><img src="/mrv/dentmetric-workspace.webp" alt="Рабочее место мастера в DentMetric" loading="lazy"/><figcaption>Рабочее место мастера и заявки от страховых</figcaption></figure>
      <figure><img src="/mrv/dentmetric-markup.webp" alt="Разметка повреждений кузова в DentMetric" loading="lazy"/><figcaption>Оценка повреждений на схеме автомобиля</figcaption></figure>
      <figure><img src="/mrv/story-35.webp" alt="Международное мероприятие, на котором представили приложение" loading="lazy"/><figcaption>Презентация приложения на мероприятии</figcaption></figure></div>
    </section>
    <PersonalCases/>
    <section><h2>90 дней работы с Никитой и приглашёнными спикерами</h2><p>12 недель, по два основных эфира в неделю. Приносишь свой проект, получаешь разбор и можешь вернуться к записи.</p>
      <div className={css.modules}>{program.map(({title,result,items},i)=><details key={title}><summary><span>0{i+1}</span> {title}<small>{result}</small></summary>{items.map(([n,t,d])=><div key={n}><strong>{t}</strong><p>{d}</p></div>)}</details>)}</div>
      <div className={css.formats}><article><h3>Группа до 20 человек</h3><p>Вместе разбираем проекты, переписки и предложения для клиентов. Доступны записи и помощь в чате текстом и голосом.</p></article>
      <article><h3>Личное сопровождение</h3><p>Вся программа группы и встреча с Никитой один на один каждую неделю. На личном созвоне разбираешь свою сделку или разработку и договариваешься с Никитой о следующем шаге.</p></article></div>

    </section>
    <Bonuses/><Outcomes/><Application/><ApplyShortcut/>
  </main>
}




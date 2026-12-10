import Highlights from './Highlights'
import ApplyShortcut from './ApplyShortcut'
import { PersonalCases, Outcomes } from './Sections'
import Image from 'next/image'
import Screenshot from './Screenshot'
import media from './media.module.css'
import copy from './formCopy.json'
import { Gallery, sites, payments } from './Gallery'
import Application from './Application'
import css from './page.module.css'

export const metadata = {
  title: { absolute: 'Morus Remidovski Vibecode — анкета' },
  description: 'Вайбкод, продажи и маркетинг. Три месяца работы с Никитой и Владом.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/practicum/mrv' },
}

export default function MRV(){
  return <main className={css.page}>
    <section className={css.hero}>
      <div className={css.brand}><b>MRV</b> Morus Remidovski Vibecode</div>
      <div className={css.intro}>
        <div className={css.faces}><img src="/practicum/nikita.jpg" alt="Никита"/><img src="/mrv/vlad.webp" alt="Влад"/><span>Привет! На связи Влад и Никита 👋</span></div>
        <h1>Выйди на <em>150 000 ₽+</em> на вайбкоде за 3 месяца</h1>
        <p><strong>С кураторами, которые сами разрабатывают и продают проекты.</strong> Пройдёшь путь от первого демо и разговора с заказчиком до оплаты, сдачи и поддержки проекта</p>
        <a href="#apply">Заполнить анкету ↓</a><small>3 месяца · Группа до 20 человек или личная работа</small>
      </div>
      <Image unoptimized className={css.art} src="/mrv/hero.webp" width={1122} height={1402} alt="Вайбкод, продажи, маркетинг и своё агентство" priority/>
    </section>
    <section className={css.origin}>
      <header><h2>С чего всё началось</h2>
        {copy.origin.map(line => <p key={line}><Highlights>{line}</Highlights></p>)}
      </header>
      <div className={media.samples}>
        <Gallery title="Сайты учеников" items={sites} />
        <Gallery title="Оплаты с практикума" items={payments} receipts />
      </div>
    </section>
    <section className={css.split}><div><h2>Многие нас просили, и мы сделали</h2>
      {copy.requests.map(line => <p key={line}><Highlights>{line}</Highlights></p>)}</div>
      <div className={media.chat}>{[17,20,42,10,55,66,24].map((id,i)=><Screenshot key={id} file={'slide-'+id} alt={'Сообщение участника о продолжении практикума · '+(i+1)}/>)}</div>
    </section>
    <section><h2>Как Влад прошёл этот путь</h2>
      <div className={css.vladLead}><img src="/mrv/vlad.webp" loading="lazy" alt="Влад за работой во время реалити"/><div>
      {copy.journey.map(line => <p key={line}><Highlights>{line}</Highlights></p>)}
      <strong className={css.amount}>570 000 ₽</strong><b>заказов за 40 дней реалити</b></div></div>
      <div className={css.deals}><article><Screenshot file="story-51" alt="Главная страница сервиса недвижимости на Пхукете"/><div><h3>Сервис поиска жилья</h3><b>185 000 ₽</b><p><Highlights>Первое предложение агентству недвижимости не подошло. Влад уточнил задачу и взял в разработку сервис по типу Airbnb для поиска жилья на Пхукете.</Highlights></p></div></article>
      <article><Screenshot file="slide-65" alt="Каталог тортов для мероприятий"/><div><h3>Торты для мероприятий</h3><b>290 000 ₽</b><p><Highlights>Второй проект — сайт для продажи тортов. Покупатель может посмотреть работы кондитера и выбрать торт к своему празднику.</Highlights></p></div></article></div>
    </section>
    <section className={css.founder}><header><img src="/practicum/nikita.jpg" alt="Никита Морус" loading="lazy"/><div><span>Кейс Никиты Моруса</span><h2>DentMetric</h2><strong className={css.amount}>1 570 000 ₽</strong><p>Итоговая стоимость проекта за 11 месяцев работы</p></div></header>
      <p><Highlights>Мы начали с задачи за 15 000 ₽. За 11 месяцев выросли до системы, в которой мастер ведёт свою работу, а компания распределяет заявки от страховых между мастерами. К проекту подключился крупный инвестор.</Highlights></p>
      <div className={media.dent}><figure><Screenshot file="dentmetric-workspace" alt="Рабочее место мастера в DentMetric"/><figcaption>Рабочее место мастера и заявки от страховых</figcaption></figure>
      <figure><Screenshot file="dentmetric-markup" alt="Разметка повреждений кузова в DentMetric"/><figcaption>Оценка повреждений на схеме автомобиля</figcaption></figure>
      <figure><Screenshot file="story-35" alt="Презентация DentMetric на международном мероприятии"/><figcaption>Международное мероприятие, где представили моё приложение DentMetric</figcaption></figure></div>
    </section>
    <PersonalCases/>
    <Outcomes/>
    <section className={css.participation}><h2>Как будем работать вместе</h2>
      {copy.formats.map(line => <p key={line}><Highlights>{line}</Highlights></p>)}
      <div className={css.formats}><article><h3>Группа до 20 человек</h3><p><Highlights>Вместе разбираем проекты, переписки и предложения для клиентов. Доступны записи и помощь в чате текстом и голосом</Highlights></p></article>
      <article><h3>Личное сопровождение</h3><p><Highlights>Вся программа группы и встреча с Никитой один на один каждую неделю. На личном созвоне разбираешь свою сделку или разработку и договариваешься с Никитой о следующем шаге</Highlights></p></article></div>

    </section>
    <Application/><ApplyShortcut/>
  </main>
}

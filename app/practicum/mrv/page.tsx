import ApplyShortcut from './ApplyShortcut'
import { PersonalCases, Outcomes } from './Sections'
import Image from 'next/image'
import Screenshot from './Screenshot'
import media from './media.module.css'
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
        <p><strong>С кураторами, которые сами разрабатывают и продают проекты.</strong> Пройдёшь путь от первого демо и разговора с заказчиком до оплаты, сдачи и поддержки проекта.</p>
        <a href="#apply">Заполнить анкету ↓</a><small>3 месяца · Группа до 20 человек или личная работа</small>
      </div>
      <Image unoptimized className={css.art} src="/mrv/hero.webp" width={1122} height={1402} alt="Вайбкод, продажи, маркетинг и своё агентство" priority/>
    </section>
    <section className={css.origin}>
      <header><h2>С чего всё началось</h2>
        <p>Мы — Влад и Никита. Влад работал разработчиком в Яндексе, Никита делает системы с ИИ для бизнеса. На наш практикум по вайбкодингу пришли почти 300 человек.</p>
        <p>За семь эфиров ребята собрали <b>117 сайтов</b> и взяли проектов примерно на <b>1,7 млн ₽</b>. Мы показывали друг другу демо, обсуждали первые заказы и разбирали, почему какие-то сделки срывались.</p>
      </header>
      <div className={media.samples}>
        <h3>Что сделали участники</h3>
        <div className={media.workGrid}>
          {([['dive','Дайвинг в Нячанге'],['events','Организация мероприятий']] as const).map(([file,title]) =>
            <figure key={file}><Screenshot file={file} alt={title}/><figcaption>{title}</figcaption></figure>)}
        </div>
        <h3>Первые оплаты</h3>
        <div className={media.receipts}>
          {([['receipt-59','100 000 ₸'],['receipt-9','75 000 ₸']] as const).map(([file,amount]) =>
            <figure key={file}><Screenshot file={file} alt={'Поступление '+amount}/><figcaption>{amount}</figcaption></figure>)}
        </div>
      </div>
    </section>
    <section className={css.split}><div><h2>Многие нас просили, и мы сделали</h2>
      <p>За две недели нам много раз писали в личку. Одни хотели разобрать свой проект, другие спрашивали про наставничество. Общий вопрос был один — как продолжить после последнего эфира?</p>
      <p>Так появился MRV. Мы объединили вайбкод, продажи, маркетинг и создание своего агентства. Пригласили спикеров, которые сами работают с заказчиками.</p></div>
      <div className={media.chat}>{[17,20,42].map((id,i)=><Screenshot key={id} file={'slide-'+id} alt={'Сообщение участника о продолжении практикума · '+(i+1)}/>)}</div>
    </section>
    <section><h2>Как Влад прошёл этот путь</h2>
      <div className={css.vladLead}><img src="/mrv/vlad.webp" loading="lazy" alt="Влад за работой во время реалити"/><div>
      <p>«Подобную систему я проходил с Никитой во время нашего реалити».</p>
      <p>Влад работал разработчиком в Яндексе. В реалити он впервые попробовал вайбкодинг и начал искать клиентов вместе с Никитой. В четырёх сериях они показали путь от первых разговоров до заказов.</p>
      <strong className={css.amount}>570 000 ₽</strong><b>заказов за 40 дней реалити</b></div></div>
      <div className={css.deals}><article><Screenshot file="story-51" alt="Главная страница сервиса недвижимости на Пхукете"/><div><h3>Сервис поиска жилья</h3><b>185 000 ₽</b><p>Первое предложение агентству недвижимости не подошло. Влад уточнил задачу и взял в разработку сервис по типу Airbnb для поиска жилья на Пхукете.</p></div></article>
      <article><Screenshot file="slide-65" alt="Каталог тортов для мероприятий"/><div><h3>Торты для мероприятий</h3><b>290 000 ₽</b><p>Второй проект — сайт для продажи тортов. Покупатель может посмотреть работы кондитера и выбрать торт к своему празднику.</p></div></article></div>
    </section>
    <section className={css.founder}><header><img src="/practicum/nikita.jpg" alt="Никита Морус" loading="lazy"/><div><span>Кейс Никиты Моруса</span><h2>DentMetric</h2><strong className={css.amount}>1 570 000 ₽</strong><p>Итоговая стоимость проекта за 11 месяцев работы.</p></div></header>
      <p>Мы начали с задачи за 15 000 ₽. За 11 месяцев выросли до системы, в которой мастер ведёт свою работу, а компания распределяет заявки от страховых между мастерами. Меня пригласили на международное мероприятие, где представили приложение. К проекту подключился крупный инвестор.</p>
      <div className={media.dent}><figure><Screenshot file="dentmetric-workspace" alt="Рабочее место мастера в DentMetric"/><figcaption>Рабочее место мастера и заявки от страховых</figcaption></figure>
      <figure><Screenshot file="dentmetric-markup" alt="Разметка повреждений кузова в DentMetric"/><figcaption>Оценка повреждений на схеме автомобиля</figcaption></figure>
      <figure><Screenshot file="story-35" alt="Международное мероприятие, на котором представили приложение"/><figcaption>Презентация приложения на мероприятии</figcaption></figure></div>
    </section>
    <PersonalCases/>
    <Outcomes/>
    <section className={css.participation}><h2>Как будем работать вместе</h2>
      <div className={css.formats}><article><h3>Группа до 20 человек</h3><p>Вместе разбираем проекты, переписки и предложения для клиентов. Доступны записи и помощь в чате текстом и голосом.</p></article>
      <article><h3>Личное сопровождение</h3><p>Вся программа группы и встреча с Никитой один на один каждую неделю. На личном созвоне разбираешь свою сделку или разработку и договариваешься с Никитой о следующем шаге.</p></article></div>

    </section>
    <Application/><ApplyShortcut/>
  </main>
}





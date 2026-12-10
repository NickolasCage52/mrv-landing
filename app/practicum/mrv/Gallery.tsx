import Screenshot from './Screenshot'
import media from './media.module.css'

type Item = readonly [file: string, caption: string]

export const sites: readonly Item[] = [
  ['slide-29', 'Выездная мафия'],
  ['dive', 'Дайвинг в Нячанге'],
  ['events', 'Организация мероприятий'],
  ['slide-44', 'Бухгалтерское бюро'],
  ['slide-2', 'Продажа бытовок'],
  ['slide-36', 'Детейлинг'],
  ['slide-1', 'Замена масла на СТО'],
]

export const payments: readonly Item[] = [
  ['tochka-300000.jpg', '300 000 ₽ · оплата по счёту'],
  ['payment-39', 'Около 120 000 ₽ наличными'],
  ['alfa-119700.jpg', '119 700 ₽ · Альфа-Банк'],
  ['cash-rubles.jpg', 'Наличные рублями'],
  ['payment-25', '500 000 ₸'],
  ['payment-59', '100 000 ₸'],
  ['payment-9', '75 000 ₸'],
  ['slide-6', '37 000 ₽ и 536 ₽'],
  ['slide-31', '36 500 ₽'],
  ['slide-15', '13 000 ₽'],
  ['payment-0', '12 500 ₽'],
  ['payment-64', '10 000 ₽'],
  ['payment-18', '7 500 ₽'],
  ['slide-40', '400 USDT'],
  ['slide-28', '251,5 USDT'],
  ['slide-22', '240 USDT'],
  ['payment-26', 'Наличные долларами'],
  ['payment-38', 'Оплата наличными в долларах'],
]

export function Gallery({ title, items, receipts = false }: {
  title: string
  items: readonly Item[]
  receipts?: boolean
}) {
  return <div>
    <h3>{title}</h3>
    <div className={receipts ? media.receipts : media.workGrid}>
      {items.map(([file, caption]) => <figure key={file}>
        <Screenshot file={file} alt={caption} />
        <figcaption>{caption}</figcaption>
      </figure>)}
    </div>
  </div>
}

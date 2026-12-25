import Icon from './Icon'

export type ServiceItem = { title: string; text: string; href: string; icon: string }

export default function ServiceList({ items, headingLevel = 3 }: { items: ServiceItem[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <ul className="services__list">
      {items.map((s) => (
        <li key={s.href}>
          <a href={s.href}>
            <span className="services__icon"><Icon name={s.icon} size={28} /></span>
            <H>{s.title}</H>
            <p>{s.text}</p>
            <span className="services__more">
              En savoir plus <Icon name="arrow" size={18} />
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

import { useState, type FormEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { ArrowUpRight, Compass, Heart, MapPin } from 'lucide-react'
import { SITES, EVENEMENTS_DEST } from './data/tourisme'
import './style.css'

const publicSite = 'https://www.visitezlesenegal.com/'
const format = new Intl.NumberFormat('fr-SN')
const markets = [
  { name: 'Sénégal', arrivals: 48200, nights: 134960 },
  { name: 'France', arrivals: 36100, nights: 238260 },
  { name: 'Afrique de l’Ouest', arrivals: 29400, nights: 117600 }
]

function useLocalList<T>(key: string, initial: T[]) {
  const [items, setItems] = useState<T[]>(() => {
    try {
      const value: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
      return Array.isArray(value) ? (value as T[]) : initial
    } catch {
      return initial
    }
  })
  const [error, setError] = useState(false)
  function save(next: T[]) {
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setItems(next)
      setError(false)
      return true
    } catch {
      setError(true)
      return false
    }
  }
  return { items, save, error }
}

function Destination() {
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('')
  const { items: favorites, save, error } = useLocalList<string>('aspt-digital-favoris-v1', [])
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const regions = [...new Set(SITES.map(site => site.region))].sort((a, b) => a.localeCompare(b, 'fr'))
  const sites = SITES.filter(
    site =>
      (!region || site.region === region) &&
      (!onlyFavorites || favorites.includes(site.id)) &&
      [site.nom, site.region, site.type].some(value => value.toLocaleLowerCase('fr').includes(query.trim().toLocaleLowerCase('fr')))
  )
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Promotion touristique</p>
          <h1>Destination Sénégal</h1>
          <p>Explorez les territoires, retrouvez vos lieux favoris et préparez votre séjour.</p>
          <a className="action" href={publicSite}>
            Visiter le portail officiel <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="hero-mark" aria-hidden="true">
          <Compass strokeWidth={0.7} />
        </div>
      </section>
      <h2>Explorer la destination</h2>
      <div className="filters">
        <label>
          Rechercher un lieu
          <input type="search" value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <label>
          Territoire
          <select value={region} onChange={event => setRegion(event.target.value)}>
            <option value="">Tous les territoires</option>
            {regions.map(name => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={onlyFavorites} onChange={event => setOnlyFavorites(event.target.checked)} /> Mes favoris (
          {favorites.length})
        </label>
      </div>
      {error && <p role="alert">Le navigateur a refusé l’enregistrement des favoris.</p>}
      <p role="status">{sites.length} lieu(x)</p>
      <div className="cards">
        {sites.map(site => {
          const favorite = favorites.includes(site.id)
          return (
            <article key={site.id}>
              <p className="eyebrow">
                <MapPin size={14} /> {site.region} / {site.type}
              </p>
              <h3>{site.nom}</h3>
              <button
                type="button"
                className="quiet"
                aria-pressed={favorite}
                onClick={() => save(favorite ? favorites.filter(id => id !== site.id) : [...favorites, site.id])}
              >
                <Heart size={16} fill={favorite ? 'currentColor' : 'none'} /> {favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              </button>
            </article>
          )
        })}
      </div>
    </>
  )
}

function Agenda() {
  return (
    <>
      <h1>Agenda de la destination</h1>
      <p>Exemples d’événements récurrents. Vérifiez les prochaines dates auprès des organisateurs.</p>
      <div className="cards">
        {EVENEMENTS_DEST.filter(event => !event.date.includes('2026')).map(event => (
          <article key={event.nom}>
            <p className="eyebrow">{event.type}</p>
            <h2>{event.nom}</h2>
            <p>{event.lieu}</p>
            <p>Période indicative – {event.date}</p>
          </article>
        ))}
      </div>
    </>
  )
}

const categories = ['Campagne', 'Salon et éductour', 'Offre et qualité', 'Partenariat']
type Initiative = { id: string; name: string; category: string; audience: string; active: boolean }
const examples: Initiative[] = [
  { id: 'demo-1', name: 'Découvrir le Sénégal en famille', category: 'Campagne', audience: 'Tourisme intérieur', active: true },
  {
    id: 'demo-2',
    name: 'Circuit patrimoine et nature',
    category: 'Offre et qualité',
    audience: 'Guides et réceptifs locaux',
    active: false
  }
]

function Promotion() {
  const { items, save, error } = useLocalList('aspt-digital-promotion-v1', examples)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const name = String(fields.get('name') ?? '').trim()
    const category = String(fields.get('category') ?? '')
    const audience = String(fields.get('audience') ?? '').trim()
    if (!name || !audience || !categories.includes(category)) return
    if (save([...items, { id: crypto.randomUUID(), name, category, audience, active: false }])) form.reset()
  }
  return (
    <>
      <h1>Programmes de promotion</h1>
      <p>Préparez une campagne, un événement ou une action avec les professionnels. Les saisies restent dans ce navigateur.</p>
      <form className="filters editor" onSubmit={submit}>
        <label>
          Intitulé
          <input name="name" required maxLength={100} />
        </label>
        <label>
          Type
          <select name="category">
            {categories.map(category => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label>
          Public ou partenaires
          <input name="audience" required maxLength={100} />
        </label>
        <button className="action" type="submit">
          Ajouter l’action
        </button>
      </form>
      {error && <p role="alert">Le navigateur a refusé l’enregistrement de cette modification.</p>}
      <div className="cards">
        {items.map(item => (
          <article key={item.id}>
            <p className="eyebrow">
              {item.category} / {item.active ? 'En cours' : 'À préparer'}
            </p>
            <h2>{item.name}</h2>
            <p>{item.audience}</p>
            <button
              className="quiet"
              type="button"
              onClick={() => save(items.map(current => (current.id === item.id ? { ...current, active: !current.active } : current)))}
            >
              {item.active ? 'Remettre en préparation' : 'Marquer en cours'}
            </button>
          </article>
        ))}
      </div>
    </>
  )
}

function Veille() {
  const [market, setMarket] = useState('')
  const rows = markets.filter(item => !market || item.name === market)
  return (
    <>
      <h1>Veille des marchés</h1>
      <p>Données mensuelles fictives pour illustrer le suivi des marchés émetteurs et du tourisme intérieur.</p>
      <div className="filters">
        <label>
          Marché
          <select value={market} onChange={event => setMarket(event.target.value)}>
            <option value="">Tous les marchés</option>
            {markets.map(item => (
              <option key={item.name}>{item.name}</option>
            ))}
          </select>
        </label>
      </div>
      <table>
        <caption>Indicateurs agrégés de fréquentation</caption>
        <thead>
          <tr>
            <th scope="col">Marché</th>
            <th scope="col">Arrivées</th>
            <th scope="col">Nuitées</th>
            <th scope="col">Nuits par arrivée</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(item => (
            <tr key={item.name}>
              <th scope="row">{item.name}</th>
              <td>{format.format(item.arrivals)}</td>
              <td>{format.format(item.nights)}</td>
              <td>{format.format(item.nights / item.arrivals)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Un échange de statistiques agrégées avec les partenaires permettrait d’alimenter ce tableau après validation des définitions et des
        responsabilités.
      </p>
    </>
  )
}

function App() {
  return (
    <HashRouter>
      <header>
        <div className="header-inner">
          <NavLink to="/" className="brand" end>
            ASPT <span>Digital</span>
          </NavLink>
          <nav aria-label="Navigation principale">
            <NavLink to="/" end>
              Destination
            </NavLink>
            <NavLink to="/agenda">Agenda</NavLink>
            <NavLink to="/promotion">Promotion &amp; partenaires</NavLink>
            <NavLink to="/veille">Veille des marchés</NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Destination />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/promotion" element={<Promotion />} />
          <Route path="/veille" element={<Veille />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer>
        ASPT Digital — Démonstrateur indépendant.{' '}
        <a href="https://mcat.gouv.sn/agence-senegalaise-de-promotion-touristique-aspt/">Missions de l’Agence</a>
      </footer>
    </HashRouter>
  )
}

createRoot(document.getElementById('root')!).render(<App />)

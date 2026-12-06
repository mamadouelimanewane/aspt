import { useState, type FormEvent } from 'react'
import { enregistrerMouvement, etablissements, inscrireDeclaration, taxeDue, tarifNuitee, type Declaration } from './taxe'
import { useLocalList } from './useLocalList'

const montant = (valeur: number) => new Intl.NumberFormat('fr-SN', { style: 'currency', currency: 'XOF' }).format(valeur)

export default function TaxePromotion() {
  const { items, save, error } = useLocalList<Declaration>('aspt-digital-taxe-v1', [])
  const [filtre, setFiltre] = useState('')
  const [message, setMessage] = useState('')
  const [validation, setValidation] = useState('')
  const lignes = items.filter(ligne => !filtre || ligne.mois === filtre)
  const dus = lignes.reduce((total, ligne) => total + taxeDue(ligne), 0)
  const verses = lignes.reduce((total, ligne) => total + ligne.verse, 0)
  const reverses = lignes.reduce((total, ligne) => total + ligne.reverse, 0)

  function enregistrer(formulaire: HTMLFormElement, calcul: () => Declaration[], confirmation: string) {
    setMessage('')
    setValidation('')
    try {
      if (save(calcul())) {
        formulaire.reset()
        setMessage(confirmation)
      }
    } catch (erreur) {
      setValidation(erreur instanceof Error ? erreur.message : 'Enregistrement impossible.')
    }
  }

  function declarer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formulaire = event.currentTarget
    const champs = new FormData(formulaire)
    enregistrer(
      formulaire,
      () => inscrireDeclaration(items, String(champs.get('etablissement')), String(champs.get('mois')), Number(champs.get('nuitees'))),
      'Déclaration enregistrée.'
    )
  }

  function mouvement(event: FormEvent<HTMLFormElement>, ligne: Declaration, operation: 'verse' | 'reverse') {
    event.preventDefault()
    const formulaire = event.currentTarget
    const champs = new FormData(formulaire)
    const valeur = Number(champs.get('montant'))
    const reference = String(champs.get('reference') ?? '')
    enregistrer(
      formulaire,
      () => items.map(item => (item.id === ligne.id ? enregistrerMouvement(item, operation, valeur, reference) : item)),
      'Mouvement enregistré.'
    )
  }

  return (
    <>
      <h1>Taxe de promotion touristique</h1>
      <p>Démonstration locale. Utilisez des données fictives. Aucun mouvement de fonds n’est exécuté.</p>
      <p>
        Calcul sur les nuitées imposables à {montant(tarifNuitee)} par nuitée.{' '}
        <a href="https://www.vie-publique.sn/documents/6284/loi-n-2012-04-du-03-janvier-2012-6284">Loi n° 2012-04</a>.
      </p>
      <article>
        <h2>Déclarer les nuitées</h2>
        <form className="filters" onSubmit={declarer}>
          <label>
            Établissement
            <select name="etablissement">
              {etablissements.map(nom => (
                <option key={nom}>{nom}</option>
              ))}
            </select>
          </label>
          <label>
            Mois déclaré
            <input type="month" name="mois" required />
          </label>
          <label>
            Nuitées imposables
            <input type="number" name="nuitees" min="0" max="1000000" step="1" required />
          </label>
          <button className="action">Enregistrer la déclaration</button>
        </form>
      </article>
      <p role="status">{message}</p>
      {(validation || error) && <p role="alert">{validation || 'Stockage de ce navigateur indisponible.'}</p>}
      <h2>Suivi du recouvrement et du reversement</h2>
      <div className="filters">
        <label>
          Filtrer par mois
          <input type="month" value={filtre} onChange={event => setFiltre(event.target.value)} />
        </label>
        {filtre && (
          <button className="quiet" onClick={() => setFiltre('')}>
            Tous les mois
          </button>
        )}
      </div>
      <dl className="cards">
        {[
          ['Taxe déclarée', dus],
          ['Versements enregistrés', verses],
          ['Reste à recouvrer', dus - verses],
          ['Reversements enregistrés', reverses],
          ['Reste à reverser', verses - reverses]
        ].map(([libelle, valeur]) => (
          <div key={libelle}>
            <dt>{libelle}</dt>
            <dd>{montant(Number(valeur))}</dd>
          </div>
        ))}
      </dl>
      <div className="cards">
        {lignes.map(ligne => (
          <article key={ligne.id}>
            <h3>{ligne.etablissement}</h3>
            <p>
              {ligne.mois} · {ligne.nuitees} nuitées
            </p>
            <p>
              Due {montant(taxeDue(ligne))} · Versée {montant(ligne.verse)} · Reversée {montant(ligne.reverse)}
            </p>
            {!!ligne.mouvements?.length && (
              <ul>
                {ligne.mouvements.map(action => (
                  <li key={action.operation + ':' + action.reference}>
                    {action.operation === 'verse' ? 'Versement' : 'Reversement'} {montant(action.montant)} · {action.reference}
                  </li>
                ))}
              </ul>
            )}
            {(['verse', 'reverse'] as const).map(operation => {
              const plafond = operation === 'verse' ? taxeDue(ligne) - ligne.verse : ligne.verse - ligne.reverse
              if (!plafond) return null
              const libelle = operation === 'verse' ? 'Versement' : 'Reversement'
              return (
                <form key={operation} className="filters" onSubmit={event => mouvement(event, ligne, operation)}>
                  <label>
                    {libelle} en FCFA
                    <input name="montant" type="number" min="1" max={plafond} step="1" required />
                  </label>
                  <label>
                    Référence du {libelle.toLowerCase()}
                    <input name="reference" maxLength={80} required />
                  </label>
                  <button className="action">Enregistrer le {libelle.toLowerCase()}</button>
                </form>
              )
            })}
          </article>
        ))}
      </div>
      {!lignes.length && <p>Aucune déclaration pour la période sélectionnée.</p>}
    </>
  )
}

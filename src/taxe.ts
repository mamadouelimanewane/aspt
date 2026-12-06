export const tarifNuitee = 1000

export interface Declaration {
  id: string
  etablissement: string
  mois: string
  nuitees: number
  verse: number
  reverse: number
  mouvements: { operation: 'verse' | 'reverse'; montant: number; reference: string }[]
}

export const etablissements = ['Hôtel Horizon (fictif)', 'Hôtel Baobab (fictif)', 'Résidence du Littoral (fictive)']

export const taxeDue = (declaration: Declaration) => declaration.nuitees * tarifNuitee

export function inscrireDeclaration(registre: Declaration[], etablissement: string, mois: string, nuitees: number): Declaration[] {
  if (!etablissements.includes(etablissement) || !/^\d{4}-(0[1-9]|1[0-2])$/.test(mois)) {
    throw new Error('Sélectionnez un établissement et un mois valides.')
  }
  if (!Number.isSafeInteger(nuitees) || nuitees < 0 || nuitees > 1_000_000) {
    throw new Error('Indiquez un nombre entier de nuitées entre 0 et 1 000 000.')
  }
  if (registre.some(ligne => ligne.etablissement === etablissement && ligne.mois === mois)) {
    throw new Error('Une déclaration existe déjà pour cet établissement et ce mois.')
  }
  return [{ id: crypto.randomUUID(), etablissement, mois, nuitees, verse: 0, reverse: 0, mouvements: [] }, ...registre]
}

export function enregistrerMouvement(
  declaration: Declaration,
  operation: 'verse' | 'reverse',
  montant: number,
  reference: string
): Declaration {
  const plafond = operation === 'verse' ? taxeDue(declaration) - declaration.verse : declaration.verse - declaration.reverse
  if (!Number.isSafeInteger(montant) || montant <= 0 || montant > plafond) {
    throw new Error('Le montant doit être un entier positif dans la limite du solde.')
  }
  const identifiant = reference.trim().toUpperCase()
  const mouvements = declaration.mouvements ?? []
  if (
    !identifiant ||
    identifiant.length > 80 ||
    mouvements.some(mouvement => mouvement.operation === operation && mouvement.reference === identifiant)
  ) {
    throw new Error('Indiquez une référence de mouvement valide et unique pour cette déclaration.')
  }
  return {
    ...declaration,
    [operation]: declaration[operation] + montant,
    mouvements: [...mouvements, { operation, montant, reference: identifiant }]
  }
}

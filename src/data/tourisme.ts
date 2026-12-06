// Information touristique de la destination — contenu de démonstration (à valider par l'ASPT / MCAT)

export interface Site {
  id: string
  nom: string
  type: 'plage' | 'nature' | 'culture' | 'patrimoine' | 'loisir' | 'ville'
  region: string
  lat: number
  lng: number
  distanceSaly: number
  description: string
  unesco?: boolean
  zoneSapco?: string
}
export const SITES: Site[] = [
  {
    id: 'saly',
    nom: 'Saly Portudal',
    type: 'plage',
    region: 'Petite Côte',
    lat: 14.446,
    lng: -17.012,
    distanceSaly: 0,
    description:
      "Première station balnéaire d'Afrique de l'Ouest (1984) : 17 hôtels, 33 résidences, golf 18 trous, plages protégées, vie nocturne, sports nautiques.",
    zoneSapco: 'SALY'
  },
  {
    id: 'psar',
    nom: 'Pointe Sarène',
    type: 'plage',
    region: 'Petite Côte',
    lat: 14.336,
    lng: -16.918,
    distanceSaly: 16,
    description: 'Nouvelle station intégrée : RIU Baobab (522 chambres), résidences Sablux, Palmera 5★ en construction, plage de 3 km.',
    zoneSapco: 'PSAR'
  },
  {
    id: 'mbod',
    nom: 'Mbodiène',
    type: 'plage',
    region: 'Petite Côte',
    lat: 14.272,
    lng: -16.869,
    distanceSaly: 25,
    description:
      'Entre lagune et océan : 504 ha, 4 km de plage préservée, future station de 6 000 lits avec éco-resorts, surf village et résidences.',
    zoneSapco: 'MBOD'
  },
  {
    id: 'bandia',
    nom: 'Réserve de Bandia',
    type: 'nature',
    region: 'Thiès',
    lat: 14.58,
    lng: -17.0,
    distanceSaly: 20,
    description:
      'Réserve animalière de 3 500 ha : rhinocéros, girafes, buffles, antilopes, crocodiles, baobabs millénaires. Safari en 4×4 à 30 minutes de Saly.'
  },
  {
    id: 'joal',
    nom: 'Joal-Fadiouth',
    type: 'culture',
    region: 'Petite Côte',
    lat: 14.163,
    lng: -16.85,
    distanceSaly: 35,
    description: 'Île aux coquillages, cimetière mixte musulman-chrétien, greniers sur pilotis, village natal de Léopold Sédar Senghor.',
    zoneSapco: 'JOAL'
  },
  {
    id: 'saloum',
    nom: 'Delta du Saloum',
    type: 'nature',
    region: 'Fatick',
    lat: 13.93,
    lng: -16.62,
    distanceSaly: 90,
    description:
      'Réserve de biosphère et site du patrimoine mondial : mangroves, bolongs, 200 îles, oiseaux migrateurs, pêche sportive, lodges écotouristiques.',
    unesco: true,
    zoneSapco: 'SALO'
  },
  {
    id: 'lacrose',
    nom: 'Lac Rose (Retba)',
    type: 'nature',
    region: 'Dakar',
    lat: 14.838,
    lng: -17.234,
    distanceSaly: 95,
    description:
      "Lac salé aux eaux roses, dunes et plage de l'Atlantique, récolte traditionnelle du sel, arrivée historique du Paris-Dakar."
  },
  {
    id: 'goree',
    nom: 'Île de Gorée',
    type: 'patrimoine',
    region: 'Dakar',
    lat: 14.667,
    lng: -17.4,
    distanceSaly: 85,
    description: "Patrimoine mondial de l'UNESCO : Maison des Esclaves, architecture coloniale, musées, à 20 minutes de chaloupe de Dakar.",
    unesco: true
  },
  {
    id: 'dakar',
    nom: 'Dakar',
    type: 'ville',
    region: 'Dakar',
    lat: 14.716,
    lng: -17.467,
    distanceSaly: 80,
    description:
      "Capitale : Musée des Civilisations noires, Monument de la Renaissance, marchés, gastronomie, vie culturelle (Dak'Art, Biennale), hub aérien."
  },
  {
    id: 'stlouis',
    nom: 'Saint-Louis',
    type: 'patrimoine',
    region: 'Saint-Louis',
    lat: 16.03,
    lng: -16.5,
    distanceSaly: 340,
    description:
      'Ancienne capitale, patrimoine mondial : île coloniale, pont Faidherbe, Langue de Barbarie, festival de jazz, parc du Djoudj (3e réserve ornithologique mondiale).',
    unesco: true,
    zoneSapco: 'NORD'
  },
  {
    id: 'niokolo',
    nom: 'Parc national du Niokolo-Koba',
    type: 'nature',
    region: 'Tambacounda',
    lat: 13.05,
    lng: -12.75,
    distanceSaly: 520,
    description:
      "Plus grand parc du Sénégal (913 000 ha), patrimoine mondial : lions, éléphants, chimpanzés, hippopotames. Écotourisme avec la SAPCO et le Ministère de l'Environnement.",
    unesco: true
  },
  {
    id: 'dindefelo',
    nom: 'Cascade de Dindéfélo',
    type: 'nature',
    region: 'Kédougou',
    lat: 12.38,
    lng: -12.32,
    distanceSaly: 600,
    description:
      'Chute de 100 m au cœur du pays bassari (patrimoine mondial), réserve naturelle communautaire, randonnée et villages bedik.'
  },
  {
    id: 'capskirring',
    nom: 'Cap Skirring',
    type: 'plage',
    region: 'Casamance',
    lat: 12.393,
    lng: -16.742,
    distanceSaly: 450,
    description:
      'Plus belles plages du pays, Club Med, culture diola, fleuve Casamance, île de Carabane. Requalification de la station par la SAPCO.',
    zoneSapco: 'CAPS'
  },
  {
    id: 'popenguine',
    nom: 'Popenguine & falaises de Toubab Dialaw',
    type: 'nature',
    region: 'Petite Côte',
    lat: 14.54,
    lng: -17.11,
    distanceSaly: 25,
    description: "Réserve naturelle, falaises rouges, sanctuaire marial, villages d'artistes."
  },
  {
    id: 'somone',
    nom: 'Lagune de la Somone',
    type: 'nature',
    region: 'Petite Côte',
    lat: 14.49,
    lng: -17.08,
    distanceSaly: 8,
    description: "Réserve naturelle d'intérêt communautaire, mangrove, pirogues, oiseaux, hôtels de charme."
  }
]

export const CLIMAT = [
  { mois: 'Jan', temp: 25, mer: 22, pluie: 0, soleil: 9 },
  { mois: 'Fév', temp: 25, mer: 21, pluie: 0, soleil: 9 },
  { mois: 'Mar', temp: 26, mer: 21, pluie: 0, soleil: 9 },
  { mois: 'Avr', temp: 26, mer: 22, pluie: 0, soleil: 9 },
  { mois: 'Mai', temp: 28, mer: 24, pluie: 1, soleil: 9 },
  { mois: 'Juin', temp: 30, mer: 26, pluie: 15, soleil: 8 },
  { mois: 'Juil', temp: 30, mer: 27, pluie: 80, soleil: 7 },
  { mois: 'Août', temp: 30, mer: 28, pluie: 200, soleil: 6 },
  { mois: 'Sep', temp: 30, mer: 28, pluie: 140, soleil: 7 },
  { mois: 'Oct', temp: 30, mer: 28, pluie: 40, soleil: 8 },
  { mois: 'Nov', temp: 29, mer: 26, pluie: 2, soleil: 9 },
  { mois: 'Déc', temp: 26, mer: 24, pluie: 0, soleil: 9 }
]

export const ACCES = [
  {
    mode: 'Avion',
    detail:
      'Aéroport international Blaise Diagne (AIBD) : 3,4 M de passagers, 32 compagnies (Air Sénégal, Air France, Turkish, Emirates, Qatar, Brussels, Iberia, Royal Air Maroc, TAP…). Paris 5 h 30, Dubaï 8 h, Casablanca 3 h, Abidjan 2 h 30.'
  },
  {
    mode: 'Route',
    detail:
      "Autoroute à péage Dakar – AIBD – Mbour – Thiès : Saly à 45 min d'AIBD, Pointe Sarène 35 min, Mbodiène 40 min. Navettes SLT (hybrides/électriques) et loueurs."
  },
  { mode: 'Rail', detail: 'Train Express Régional Dakar – Diamniadio – AIBD (2024-2025) ; connexion route vers la Petite Côte.' },
  { mode: 'Mer', detail: 'Port autonome de Dakar (croisières), port de Mbour (pêche), projet de port de plaisance sur la Petite Côte.' }
]

export const PRATIQUE = [
  {
    theme: 'Formalités',
    detail:
      'Visa non requis pour les ressortissants CEDEAO, UE, Royaume-Uni, États-Unis, Canada, Maroc, Turquie, pays du Golfe (séjours < 90 jours) ; passeport valide 6 mois.'
  },
  {
    theme: 'Monnaie',
    detail:
      'Franc CFA (XOF), parité fixe 1 € = 655,957 FCFA. Cartes acceptées dans les hôtels ; paiement mobile (Wave, Orange Money) généralisé.'
  },
  { theme: 'Langues', detail: 'Français (officiel), wolof ; anglais dans les hôtels internationaux.' },
  {
    theme: 'Santé',
    detail:
      'Vaccin fièvre jaune recommandé ; prophylaxie antipaludique selon saison ; cliniques privées à Dakar et Mbour, centre de santé de Saly.'
  },
  {
    theme: 'Sécurité',
    detail:
      "Pays stable, classé parmi les plus sûrs d'Afrique de l'Ouest ; brigade touristique de gendarmerie à Saly ; numéro d'urgence 17."
  },
  { theme: 'Fuseau horaire', detail: "GMT toute l'année (UTC+0), sans changement d'heure." },
  {
    theme: 'Électricité',
    detail: "230 V, prises type C/E. Réseau Senelec ; les stations SAPCO disposent d'un éclairage public et de réseaux dédiés."
  },
  {
    theme: 'Gastronomie',
    detail: 'Thiéboudienne (patrimoine immatériel UNESCO), yassa, mafé, poisson et fruits de mer de Mbour, bissap, bouye.'
  }
]

export const EVENEMENTS_DEST = [
  {
    nom: 'Jeux Olympiques de la Jeunesse Dakar 2026',
    date: '31 oct. – 13 nov. 2026',
    lieu: 'Dakar, Diamniadio, Saly',
    type: 'sport',
    detail: 'Premiers JOJ en Afrique ; beach-volley et aviron à Saly (sites SAPCO).'
  },
  {
    nom: 'Saly Expo',
    date: 'Novembre',
    lieu: 'Saly Portudal',
    type: 'salon',
    detail: 'Salon économique et touristique de la Petite Côte (SAPCO, CICES, mairie) — 240 exposants en 2025.'
  },
  {
    nom: 'Saint-Louis Jazz Festival',
    date: 'Mai',
    lieu: 'Saint-Louis',
    type: 'culture',
    detail: 'Festival de jazz de référence en Afrique, depuis 1993.'
  },
  {
    nom: "Dak'Art — Biennale de l'art africain contemporain",
    date: 'Mai – juin (années paires)',
    lieu: 'Dakar',
    type: 'culture',
    detail: "Plus grande biennale d'art contemporain d'Afrique."
  },
  {
    nom: 'Grand Magal de Touba',
    date: 'Selon le calendrier lunaire',
    lieu: 'Touba',
    type: 'religieux',
    detail: 'Pèlerinage mouride, plusieurs millions de fidèles.'
  },
  {
    nom: 'Kayar / Mbour — fêtes de la pêche',
    date: 'Saison sèche',
    lieu: 'Petite Côte',
    type: 'culture',
    detail: 'Retour des pirogues, marchés au poisson.'
  },
  {
    nom: 'Tournoi international de golf de Saly',
    date: 'Février',
    lieu: 'Saly Golf Club',
    type: 'sport',
    detail: 'Parcours 18 trous en bord de mer.'
  },
  {
    nom: 'Championnats de surf et kite — Petite Côte',
    date: 'Décembre – mars',
    lieu: 'Mbodiène, Ngaparou',
    type: 'sport',
    detail: 'Spots réputés ; surf village prévu à Mbodiène.'
  }
]

export const CHIFFRES_DEST = [
  { label: 'Visiteurs internationaux 2025', valeur: '1,95 M', note: '+9,4 % · objectif 3 M en 2030' },
  { label: 'Passagers AIBD 2025', valeur: '3,4 M', note: '32 compagnies' },
  { label: 'Lits touristiques', valeur: '≈ 45 000', note: 'dont 10 000 à Saly' },
  { label: 'Sites UNESCO', valeur: '7', note: 'Gorée, Saint-Louis, Saloum, Niokolo-Koba, Djoudj, Bassari, cercles mégalithiques' },
  { label: 'Ensoleillement', valeur: '3 000 h/an', note: 'Saison sèche novembre – mai' },
  { label: 'Température de la mer', valeur: '21 – 28 °C', note: "Baignade toute l'année" }
]

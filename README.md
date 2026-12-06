# ASPT Digital

Démonstrateur indépendant de promotion de la Destination Sénégal. Il comprend un guide touristique, un agenda, un registre d’actions de promotion et une veille des marchés.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
```

Le site statique est généré dans `dist/`. Sur Vercel, sélectionner le préréglage Vite. La navigation utilise des fragments d’URL. Les données de démonstration et les favoris sont locaux au navigateur.

## Taxe de promotion touristique

Le module reprend le parcours de collecte du démonstrateur d’origine avec des établissements fictifs et des nuitées agrégées. Il suit trois montants distincts. La taxe déclarée est calculée au tarif de 1 000 FCFA par nuitée imposable. Les versements et les reversements sont enregistrés séparément, avec une référence et un solde. Une déclaration unique est admise par établissement et par mois.

Une déclaration seule ne prouve ni l’encaissement ni le reversement. Pour un pilote, le rapprochement doit partir des références des bordereaux des établissements et des relevés transmis par le service habilité. Mesurer le taux de déclaration, les sommes encaissées, les sommes reversées et le délai de rapprochement permet de situer la perte dans le circuit. Le comité institué en juin 2025 est chargé d’évaluer le système de collecte. Le mandat de recouvrement, les responsabilités, l’assiette applicable et les échanges de données sont à valider avant une mise en service. [Loi n° 2012-04](https://www.vie-publique.sn/documents/6284/loi-n-2012-04-du-03-janvier-2012-6284) · [Arrêté conjoint de 2025](https://legi.sn/legislation/7849_1785261966637_z8mjrc)

Le module local ne transmet aucune donnée ni aucun paiement. Les fiches nominatives de voyageurs, les sanctions, les paiements intégrés et la répartition des fonds exigent un cadrage distinct avec les autorités concernées.

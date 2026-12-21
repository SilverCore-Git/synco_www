# Branche `papaye` : changements par rapport à `main`

6 commits, tous du 11/12/2026. 6 fichiers modifiés (+30 / −15).

## 1. Tarif : configurateur et offres payantes réactivés

`src/lib/pricing.ts` : `PRICING_ENABLED` passe de `false` à `true`.

- Le bouton « Faire une estimation » de l'offre Équipe est de nouveau cliquable (il n'affiche plus « Non disponible »).
- Le lien « Configurateur » du footer est de nouveau actif.
- La route `/configurateur` ne redirige plus vers l'accueil.

`CLAUDE.md` a été mis à jour (« currently `true` »).

## 2. Configurateur : 100 utilisateurs au maximum, sur devis au-delà

- `src/lib/pricing.ts` : `MAX_USERS` passe de `1000` à `100`.
- `src/pages/Configurateur.tsx` : le champ « utilisateurs » utilise `MAX_USERS` au lieu de la valeur `1000` codée en dur.
- Ajout sous le champ : « Au-delà de 100 utilisateurs : **sur devis** ». Le lien passe par `ContactLink`.

## 3. Configurateur : nouvelles descriptions des modules

`src/lib/pricing.ts`, tableau `MODULES` :

| Module | Avant | Après |
|---|---|---|
| Tâches | Kanban par espace et vue globale de vos tâches. | Qui fait quoi, pour quand : un tableau par projet et toutes vos tâches en un coup d'œil. |
| Fichiers | Un espace de fichiers pour chaque espace de travail. | Un explorateur complet, avec aperçu et éditeur intégrés. |
| Agenda | Calendrier personnel et partagé, invités, rappels. | Votre planning et celui de l'équipe : invitations, rappels et rendez-vous récurrents. |
| Synco AI | Assistant IA, en local (WebGPU) ou dans le cloud. | Un assistant qui crée vos tâches, range vos fichiers et cherche sur le web, sur votre appareil ou dans le cloud. |

## 4. Tarif : l'offre « Projetez-vous » inclut 1 Go de stockage

`src/sections/home/Pricing.tsx` : « 0 Go de stockage » devient « 1 Go de stockage ».

## 5. Accueil : section Technologie, nouvelles cartes E2EE

`src/sections/home/Technology.tsx` : les trois cartes sur le chiffrement de bout en bout ont été réécrites.

| Avant | Après |
|---|---|
| **Conçu pour les données sensibles** : Par exemple : [Exemples de données sensibles]. | **Un cadenas réputé incassable** : vos données sont chiffrées avec l'AES-256-GCM, l'algorithme de chiffrement des banques et des services secrets. |
| **Cryptographie asymétrique** : un système de clé publique et de clé privée. | **Prêt pour l'ère quantique** : grâce à l'AES-256-GCM, nos chiffrements sont prêts et résisteront aux ordinateurs quantiques. |
| **Principe de zero-knowledge** : seuls l'émetteur et le destinataire peuvent lire l'information. | **Vous seul avez la clé** : seuls vous et vos invités pouvez lire vos données. Nos serveurs n'en voient qu'un charabia illisible. |

La carte 04 « Pour plus de technique » devient **« Envie de voir sous le capot ? »**, avec un texte en dessous : « Tout le fonctionnement est expliqué, étape par étape. » Le lien vers la documentation est conservé.

## 6. Footer : phrase de présentation de Synco

`src/data/site.ts` : le texte provisoire `[Phrase de présentation de Synco]` est remplacé par :

> Synco réunit la messagerie, les fichiers, l'agenda et les tâches de votre équipe dans une seule application, chiffrée de bout en bout et hébergée en France.

## Historique des commits

| Commit | Message |
|---|---|
| `3da032a` | feat(home): réécrit les cartes E2EE de la section Technologie |
| `8555415` | fix(tarif): l'offre Projetez-vous inclut 1 Go de stockage |
| `18c8726` | feat(configurateur): réécrit les descriptions des modules |
| `2f01768` | feat(tarif): réactive le configurateur et les offres payantes |
| `6195dd3` | feat(configurateur): plafonne à 100 utilisateurs, sur devis au-delà |
| `24e8360` | feat(footer): ajoute la phrase de présentation de Synco |

# WorkIn Afrika — Interface utilisateur

Plateforme web de mise en relation emploi et candidats dans l’espace francophone africain. Interface moderne avec accueil, offres d’emploi, contact, connexion et inscription (candidat / employeur).

---

## Fonctionnalités

- **Accueil** : hero, présentation candidats/entreprises, offres à la une
- **Emplois** : liste des offres avec filtres (pays, catégorie, type de contrat), recherche
- **Contact / À propos** : formulaire et informations de contact
- **Connexion** : email/mot de passe, « Se souvenir de moi », mot de passe oublié, connexion LinkedIn et Google
- **Inscription** :
  - **Candidat** : nom, prénom, genre, date de naissance, mail, téléphone, adresse, pays, ville/région, catégories d’alerte, mot de passe, photo de profil (facultatif)
  - **Employeur** : nom de l’entreprise, téléphone, mail, mot de passe, logo, adresse, site web, taille d’entreprise, à propos, page LinkedIn, pays, ville, vidéo de présentation (optionnel), pièces justificatives RCCM

---

## Prérequis

- **Node.js** 18.x ou plus récent ([télécharger](https://nodejs.org/))
- **npm** (fourni avec Node.js) ou **yarn** / **pnpm**

Vérifier les versions :

```bash
node -v   # ex. v20.x ou v22.x
npm -v    # ex. 10.x
```

---

## Télécharger et lancer le projet

### 1. Récupérer le code

**Option A — Cloner avec Git**

```bash
git clone https://github.com/VOTRE-UTILISATEUR/workinafrika-ui.git
cd workinafrika-ui
```

Remplacez `VOTRE-UTILISATEUR` par le nom d’utilisateur ou l’organisation GitHub du dépôt.

**Option B — Télécharger en ZIP**

1. Sur la page GitHub du projet, cliquer sur **Code** → **Download ZIP**
2. Extraire l’archive
3. Ouvrir un terminal dans le dossier extrait

### 2. Installer les dépendances

```bash
npm install
```

(ou `yarn install` / `pnpm install` si vous utilisez ces outils)

### 3. Lancer l’application en mode développement

```bash
npm run dev
```

L’application est disponible à l’adresse : **http://localhost:3000**

Modifier le code dans `app/` ou `components/` : la page se met à jour automatiquement.

### 4. Arrêter le serveur

Dans le terminal où tourne `npm run dev`, appuyer sur **Ctrl + C**.

---

## Autres commandes utiles

| Commande        | Description                                      |
|-----------------|--------------------------------------------------|
| `npm run dev`   | Lance le serveur de développement (port 3000)   |
| `npm run build` | Génère la version de production                  |
| `npm run start` | Lance le serveur après un `npm run build`        |
| `npm run lint`  | Vérification du code avec ESLint                 |

---

## Structure du projet (résumé)

```
workinafrika-ui/
├── app/
│   ├── page.tsx          # Page d’accueil
│   ├── layout.tsx        # Layout global
│   ├── globals.css       # Styles globaux
│   ├── connexion/        # Connexion + mot de passe oublié
│   ├── inscription/     # Inscription candidat / employeur
│   ├── emplois/          # Liste des offres d’emploi
│   └── contacts/         # Contact / À propos
├── components/            # Composants réutilisables (Navbar, Footer, Hero, etc.)
├── public/               # Fichiers statiques (images, logos)
├── package.json
├── tailwind.config.js
└── README.md
```

---

## Technologies

- **Next.js 16** (React) — framework et routage
- **React 19** — interface
- **TypeScript** — typage
- **Tailwind CSS** — mise en forme

---

## Licence

Projet privé. Tous droits réservés.

---

## Pousser le projet sur GitHub

1. **Créer un dépôt sur GitHub**  
   Sur [github.com](https://github.com), cliquer sur **New repository**. Nom suggéré : `workinafrika-ui`. Ne pas cocher « Initialize with README » si le projet a déjà un README.

2. **Lier le dépôt et pousser** (à exécuter dans le dossier du projet) :
   ```bash
   git remote add origin https://github.com/VOTRE-UTILISATEUR/workinafrika-ui.git
   git branch -M main
   git push -u origin main
   ```
   Remplacer `VOTRE-UTILISATEUR` par votre nom d’utilisateur ou l’organisation GitHub.

3. **Partager le lien**  
   Envoyer l’URL du dépôt (ex. `https://github.com/VOTRE-UTILISATEUR/workinafrika-ui`) pour que d’autres puissent cloner ou télécharger le projet. Les instructions pour lancer le projet sont dans ce README et dans `docs/INSTRUCTIONS.md`.

---

## Support

Pour toute question sur l’installation ou l’exécution du projet, ouvrir une issue sur le dépôt GitHub ou contacter l’équipe WorkIn Afrika.

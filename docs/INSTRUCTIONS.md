# Instructions pour exécuter WorkIn Afrika

Document en français : comment télécharger et lancer le projet.

---

## 1. Télécharger le projet

- Aller sur le dépôt GitHub du projet.
- Soit **cloner** avec Git :
  ```bash
  git clone https://github.com/VOTRE-UTILISATEUR/workinafrika-ui.git
  cd workinafrika-ui
  ```
- Soit cliquer sur **Code** → **Download ZIP**, extraire le fichier, puis ouvrir un terminal dans le dossier extrait.

---

## 2. Installer Node.js (si nécessaire)

- Télécharger Node.js (version 18 ou plus) : https://nodejs.org/
- Vérifier l’installation :
  ```bash
  node -v
  npm -v
  ```

---

## 3. Installer les dépendances

Dans le dossier du projet, exécuter :

```bash
npm install
```

---

## 4. Lancer l’application

```bash
npm run dev
```

Ouvrir un navigateur à l’adresse : **http://localhost:3000**

---

## 5. Arrêter l’application

Dans le terminal : **Ctrl + C**

---

## Résumé des commandes

| Action              | Commande        |
|--------------------|-----------------|
| Installer          | `npm install`   |
| Lancer (dev)       | `npm run dev`   |
| Build production   | `npm run build` |
| Lancer (prod)      | `npm run start` |

Pour plus de détails, voir le **README.md** à la racine du projet.

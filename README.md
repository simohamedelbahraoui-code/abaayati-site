# ABAAYATI Collection Élégence

Projet React + Vite prêt à publier sur GitHub puis sur Vercel.

## 1) Lancer le site sur votre ordinateur

Installez Node.js, puis dans le dossier du projet :

```bash
npm install
npm run dev
```

## 2) Construire la version de production

```bash
npm run build
```

## 3) Publier sur GitHub

- Créez un repository vide sur GitHub
- Uploadez tous les fichiers de ce dossier
- Vérifiez que `package.json` est bien à la racine

## 4) Publier sur Vercel

- Connectez votre compte GitHub à Vercel
- Importez ce repository
- Vercel détectera automatiquement Vite
- Cliquez sur **Deploy**

## Structure du projet

- `public/logo.png` : logo de la marque
- `src/App.jsx` : contenu principal du site
- `src/index.css` : design beige/gold
- `index.html` : base HTML du site

## Modifications simples

### Changer l'Instagram
Dans `src/App.jsx`, remplacez la valeur de `instagramUrl`.

### Changer l'email
Dans `src/App.jsx`, modifiez `contact@abaayati.com`.

### Changer le texte
Dans `src/App.jsx`, remplacez directement les phrases.

### Changer le logo
Remplacez le fichier `public/logo.png` par votre nouveau logo, en gardant le même nom.

# Portfolio de Bulent KURT

Je suis développeur web full stack en alternance chez MTD Construction et étudiant en licence professionnelle Métiers de l’informatique : applications web à l’IUT d’Évry. Ce portfolio présente mon expérience en entreprise, mes projets personnels et les travaux que j’ai réalisés en BTS SIO option SLAM.

- [Mon expérience chez MTD Construction](pages/stages.html)
- [Mes projets](pages/situations.html), dont [FleetCare Pro](pages/situation-04.html)
- [Mon parcours de formation](pages/formation.html) et [mon CV](assets/documents/CV_Bulent_KURT.pdf)

## Aperçu local

Le site utilise des pages HTML, une feuille de style et du JavaScript. À la racine du dépôt, lancer `python3 -m http.server 8000`, puis ouvrir `http://localhost:8000`.

Le projet GitHub est relié à Cloudflare Pages. Le contrôle **Cloudflare Pages** associé au commit indique le résultat du déploiement.

<details>
<summary>Notes de la version préparée pour le BTS SIO</summary>

# Portfolio BTS SIO SLAM - Épreuve E4

Portfolio numérique statique pour le BTS Services Informatiques aux Organisations, option SLAM (Solutions Logicielles et Applications Métiers).

## 📋 Description

Ce portfolio a été conçu pour présenter les compétences, situations professionnelles et parcours d'un candidat au BTS SIO option SLAM. Il est **100% offline**, sans aucune dépendance à des CDN ou librairies externes.

Les éléments de preuve (compte rendu, dépôt GitHub, documentation, démonstration, etc.) sont regroupés **dans chaque page de situation professionnelle** pour une lecture autonome et un accès direct pour le jury.

### Caractéristiques

- ✅ **100% statique et offline** - Fonctionne sans connexion internet
- ✅ **Design bleu moderne** - Palette bleue cohérente, cartes arrondies, ombres douces
- ✅ **Mode sombre** - Toggle avec sauvegarde localStorage
- ✅ **Responsive** - Adapté mobile, tablette et desktop
- ✅ **Accessible** - Contrastes respectés, focus visible, aria-labels
- ✅ **Polices locales** - Poppins (titres) + Inter (texte) en woff2
- ✅ **Tableau E4 filtrable** - Recherche et filtres dynamiques
- ✅ **Code propre et commenté** - Prêt à compléter

## 📁 Structure du projet

```
portfolio-bts/
├── index.html                    # Page d'accueil
├── README.md                     # Ce fichier
│
├── pages/
│   ├── a-propos.html            # Présentation personnelle
│   ├── formation.html           # Parcours de formation
│   ├── competences-bts.html     # Tableau de synthèse E4 (filtrable)
│   ├── situations.html          # Liste des 4 situations professionnelles
│   ├── situation-01.html        # Détail situation professionnelle 01
│   ├── situation-02.html        # Détail situation professionnelle 02
│   ├── situation-03.html        # Détail situation professionnelle 03
│   ├── situation-04.html        # Détail situation professionnelle 04
│   ├── stages.html              # Expériences en entreprise
│   ├── veille-technologique.html # Veille technologique
│   └── contact.html             # Coordonnées et formulaire
│
├── assets/
│   ├── css/
│   │   └── style.css            # Styles complets (mode clair/sombre)
│   │
│   ├── js/
│   │   └── main.js              # JavaScript (dark mode, nav, filtres)
│   │
│   ├── data/
│   │   └── data.js              # Données centralisées à compléter
│   │
│   └── fonts/                   # Dossier pour les polices woff2
│       ├── poppins.woff2        # Police titres (h1, h2, h3, navbar)
│       └── inter.woff2          # Police texte courant
│
└── (à créer)
    ├── assets/images/           # Vos captures d'écran et images
    └── assets/documents/        # Vos PDF et documents
```

## 🚀 Installation et utilisation

### 1. Télécharger les polices (optionnel)

Pour un rendu typographique optimal, téléchargez les fichiers `.woff2` :

#### 📥 Où télécharger ?

Utilisez **Google Webfonts Helper** (téléchargement direct, sans compte) :
- 🔗 **https://gwfh.mranftl.com/fonts**

#### Polices à télécharger

| Police | Usage | Lien |
|--------|-------|------|
| **Poppins** | Titres (h1, h2, h3), navbar, boutons | [Télécharger Poppins](https://gwfh.mranftl.com/fonts/poppins) |
| **Inter** | Texte courant, paragraphes | [Télécharger Inter](https://gwfh.mranftl.com/fonts/inter) |

#### Noms des fichiers attendus

Placez les fichiers dans `assets/fonts/` avec ces noms **exacts** :

```
assets/fonts/
├── poppins.woff2    ← Police pour les titres
└── inter.woff2      ← Police pour le texte
```

#### Comment faire ?

1. Allez sur https://gwfh.mranftl.com/fonts
2. Recherchez "Poppins", sélectionnez les styles (regular, medium, semibold, bold)
3. Téléchargez le fichier `.woff2` et renommez-le `poppins.woff2`
4. Répétez pour "Inter" → `inter.woff2`
5. Placez les deux fichiers dans `assets/fonts/`

> **💡 Note :** Sans les polices, le site fonctionne parfaitement avec les polices système de secours (Segoe UI, Helvetica, Arial).

### 2. Compléter vos informations

1. Ouvrez `assets/data/data.js`
2. Remplacez tous les `[À compléter]` par vos informations personnelles
3. Les données seront automatiquement affichées sur les pages

### 3. Compléter les pages HTML

Parcourez chaque page HTML et remplacez les `[À compléter]` restants :
- Titres et descriptions
- Liens vers GitHub et LinkedIn
- Chemins vers vos documents et images

### 4. Ajouter vos documents

Créez les dossiers suivants et ajoutez vos fichiers :
```
assets/images/      # Captures d'écran, photos
assets/documents/   # PDF, attestations
```

### 5. Tester localement

Ouvrez simplement `index.html` dans votre navigateur. Aucun serveur nécessaire !

## 🎨 Personnalisation

### Couleurs

Le design system utilise une palette bleue cohérente :

```css
:root {
    /* 🌞 MODE CLAIR */
    --color-background: #FFFFFF;    /* Fond blanc pur */
    --color-header: #E8F4FC;        /* Header bleu très clair */
    --color-card: #F5FAFF;          /* Cards bleu pastel */
    --color-heading: #1E3A5F;       /* Titres bleu nuit */
    --color-primary: #2563EB;       /* Accent bleu royal */
}

[data-theme="dark"] {
    /* 🌙 MODE SOMBRE (doux) */
    --color-background: #0F172A;    /* Fond bleu nuit */
    --color-header: #1E293B;        /* Header bleu sombre */
    --color-card: #1E293B;          /* Cards gris-bleu */
    --color-text: #F1F5F9;          /* Texte clair */
    --color-primary: #60A5FA;       /* Accent bleu lumineux */
}
```

### Polices

Les polices sont configurées via des variables CSS :

```css
:root {
    /* Poppins pour les titres h1, h2, h3, navbar */
    --font-heading: 'Poppins', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
    
    /* Inter pour le texte courant */
    --font-body: 'Inter', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
}
```

**Fichiers attendus :**
- `assets/fonts/poppins.woff2` → titres, navbar
- `assets/fonts/inter.woff2` → texte, paragraphes

### Mode sombre

Le mode sombre est géré automatiquement :
- Détection de la préférence système au premier chargement
- Sauvegarde du choix dans localStorage
- Toggle accessible dans la navbar

## 📝 Structure des données (data.js)

### Profil

```javascript
profil: {
    nom: "Votre nom",
    prenom: "Votre prénom",
    option: "SLAM",
    annee: "2024-2026",
    // ...
}
```

### Compétences BTS

```javascript
competencesEntries: [
    {
        code: "B1.1",
        intitule: "Gérer le patrimoine informatique",
        mission: "Description de votre activité",
        contexte: "Formation / Stage",
        outils: ["Outil 1", "Outil 2"],
        preuves: ["P01", "SP01"]
    },
    // ...
]
```

### Situations professionnelles

```javascript
situations: [
    {
        id: "SP01",
        titre: "Titre de la situation",
        contexte: "Formation / Stage",
        periode: "Janvier - Mars 2025",
        technos: ["HTML", "CSS", "JavaScript"],
        competences: ["B2.1", "B2.3"],
        // ...
    }
]
```

## 📱 Responsive

Le design s'adapte à tous les écrans :

| Écran | Largeur | Comportement |
|-------|---------|--------------|
| Desktop | > 992px | Navigation complète, grilles multi-colonnes |
| Tablette | 768-992px | Navigation adaptée, 2 colonnes |
| Mobile | < 768px | Menu burger, 1 colonne |
| Petit mobile | < 480px | Boutons pleine largeur |

## ♿ Accessibilité

- Contrastes WCAG AA respectés
- Focus visible sur tous les éléments interactifs
- Attributs `aria-*` sur les éléments de navigation
- Navigation au clavier fonctionnelle
- Textes alternatifs pour les images (à compléter)

## 🖨️ Impression

Une feuille de styles d'impression est incluse :
- Suppression des éléments de navigation
- Couleurs adaptées à l'impression
- URLs affichées après les liens

## 📄 Pages détaillées

### Tableau de synthèse (competences-bts.html)

Le tableau E4 est généré dynamiquement depuis `data.js` avec :
- Recherche en temps réel
- Filtrage par bloc (1, 2, 3)
- Filtrage par contexte (Formation, Stage, Projet)
- Compteur de résultats

### Situations professionnelles

Chaque situation suit la structure officielle E5 :
1. Présentation du contexte
2. Besoin et problématique
3. Solution proposée
4. Compétences mobilisées
5. Productions et livrables
6. Bilan et retour d'expérience

## 🔧 Technologies utilisées

- **HTML5** sémantique
- **CSS3** avec variables et Flexbox/Grid
- **JavaScript** vanilla (ES6+)
- **Aucune dépendance externe**

## 📋 Checklist avant le rendu

- [ ] Toutes les informations personnelles complétées
- [ ] Photos et captures d'écran ajoutées
- [ ] Documents PDF (attestations, tableau E4) ajoutés
- [ ] Liens GitHub/LinkedIn fonctionnels
- [ ] Test sur mobile et desktop
- [ ] Test du mode sombre
- [ ] Vérification des fautes d'orthographe
- [ ] Polices téléchargées : `poppins.woff2` et `inter.woff2` (optionnel)

## 📞 Support

Ce portfolio est un template à compléter. Pour toute question concernant :
- **Le BTS SIO** : Contactez votre établissement
- **Le code** : Consultez les commentaires dans les fichiers

---

**Bonne chance pour votre BTS SIO ! 🎓**

*Portfolio créé avec HTML, CSS et JavaScript vanilla - 100% offline*

</details>

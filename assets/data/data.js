/**
 * Portfolio BTS SIO SLAM - Données Centralisées
 * ==============================================
 * 
 * Ce fichier contient toutes les données du portfolio.
 * Donnees centralisees du portfolio.
 * 
 * Structure conforme aux épreuves E4 (Support et mise à disposition)
 * et E5 (Conception et développement d'applications) du BTS SIO.
 * 
 * Version publication : uniquement du contenu presentable.
 */

const portfolioData = {

    // =========================================================================
    // PROFIL - Informations personnelles du candidat
    // =========================================================================
    profil: {
        nom: "KURT",
        prenom: "Bulent",
        etablissement: "IUT d’Évry, Université Évry Paris-Saclay",
        ville: "Évry-Courcouronnes",
        email: "bulentkurt802@gmail.com",
        telephone: "06 38 01 83 21",
        telephoneHref: "tel:+33638018321",
        localisation: "Évry-Courcouronnes (91)",
        photo: "",
        titrePrincipal: "Développeur web full stack en alternance",
        presentationAccueil:
            "Je prépare la licence professionnelle Métiers de l’informatique : applications web à l’IUT d’Évry. Chez MTD Construction, je travaille sur les outils numériques utilisés au bureau et sur les chantiers.",
        objectifProfessionnel:
            "Je veux concevoir des applications de gestion faciles à prendre en main, du premier écran jusqu’à la base de données.",
        resumeParagraphes: [],
        technos: ["PHP", "Symfony", "Laravel", "JavaScript", "HTML/CSS", "MySQL", "PostgreSQL", "Git"],

        // Réseaux sociaux / liens
        reseaux: {
            linkedin: "https://www.linkedin.com/in/bk910/",
            github: "https://github.com/Bulo91",
            portfolio: "https://portfolio-bulent.com"
        }
    },

    // =========================================================================
    // COMPÉTENCES DU RÉFÉRENTIEL BTS SIO
    // =========================================================================
    // Structure officielle pour le tableau de synthèse E4/E5
    // 
    // Blocs de compétences :
    // - Bloc 1 : Support et mise à disposition de services informatiques
    // - Bloc 2 : Conception et développement d'applications (SLAM)
    // - Bloc 3 : Cybersécurité des services informatiques
    //
    // Pour chaque compétence, indiquez :
    // - code : Code officiel (B1.1, B2.1, etc.)
    // - intitule : Intitulé officiel de la compétence
    // - mission : Description de la mission/activité réalisée
    // - contexte : "Formation", "Stage" ou "Projet personnel"
    // - outils : Technologies et outils utilisés
    // - preuves : Références aux preuves (SP01, P01, etc.)
    // - resultats : Résultats obtenus
    // =========================================================================
    competencesEntries: [
        // =====================================================================
        // BLOC 1 - Support et mise à disposition de services informatiques
        // =====================================================================
        {
            code: "B1.1",
            intitule: "Gérer le patrimoine informatique",
            mission: "Participation a des projets de developpement et suivi de l'environnement technique de travail.",
            contexte: "Formation",
            outils: ["Git", "VS Code"],
            preuves: ["SP01", "SP02", "SP03"],
            resultats: "Prise en main d'un environnement de developpement structure."
        },
        {
            code: "B1.2",
            intitule: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
            mission: "Traitement de demandes d'evolution sur des applications existantes.",
            contexte: "Formation",
            outils: ["Symfony", "C#", "Android"],
            preuves: ["SP01", "SP02", "SP03"],
            resultats: "Corrections et evolutions fonctionnelles livrees."
        },
        {
            code: "B1.3",
            intitule: "Développer la présence en ligne de l'organisation",
            mission: "Mise en avant de realisations via un portfolio web professionnel.",
            contexte: "Projet",
            outils: ["HTML", "CSS", "JavaScript"],
            preuves: ["Portfolio"],
            resultats: "Presence en ligne claire et structuree."
        },
        {
            code: "B1.4",
            intitule: "Travailler en mode projet",
            mission: "Organisation des taches et suivi d'avancement sur les situations professionnelles.",
            contexte: "Formation",
            outils: ["Kanban", "GitHub"],
            preuves: ["SP01", "SP02", "SP03"],
            resultats: "Pilotage plus rigoureux des livrables."
        },
        {
            code: "B1.5",
            intitule: "Mettre à disposition des utilisateurs un service informatique",
            mission: "Mise a disposition d'applications testees et documentees.",
            contexte: "Formation",
            outils: ["API REST", "MySQL"],
            preuves: ["SP01", "SP02"],
            resultats: "Services utilisables et maintenables."
        },
        {
            code: "B1.6",
            intitule: "Organiser son développement professionnel",
            mission: "Veille et progression technique continue sur des outils de developpement.",
            contexte: "Formation",
            outils: ["Google Alerts", "Documentation technique"],
            preuves: ["Veille technologique"],
            resultats: "Amelioration continue des competences."
        },

        // =====================================================================
        // BLOC 2 - SLAM : Conception et développement d'applications
        // =====================================================================
        {
            code: "B2.1",
            intitule: "Concevoir et développer une solution applicative",
            mission: "Conception et developpement de fonctionnalites web et mobile.",
            contexte: "Formation",
            outils: ["Symfony", "Java", "C#"],
            preuves: ["SP01", "SP02", "SP03"],
            resultats: "Fonctionnalites metier developpees et integrees."
        },
        {
            code: "B2.2",
            intitule: "Assurer la maintenance corrective ou évolutive d'une solution applicative",
            mission: "Maintenance evolutive des applications existantes.",
            contexte: "Formation",
            outils: ["Android Studio", "Visual Studio"],
            preuves: ["SP02", "SP03"],
            resultats: "Ameliorations fonctionnelles et stabilisation."
        },
        {
            code: "B2.3",
            intitule: "Gérer les données",
            mission: "Conception, interrogation et evolution de bases de donnees.",
            contexte: "Formation",
            outils: ["MySQL", "SQL", "SQLite"],
            preuves: ["SP01", "SP02", "SP03"],
            resultats: "Donnees structurees et exploitees correctement."
        },

        // =====================================================================
        // BLOC 3 - Cybersécurité des services informatiques
        // =====================================================================
        {
            code: "B3.1",
            intitule: "Protéger les données à caractère personnel",
            mission: "Prise en compte des bonnes pratiques sur les donnees personnelles.",
            contexte: "Formation",
            outils: ["Validation de formulaires", "Controle d'acces"],
            preuves: ["SP01", "SP02"],
            resultats: "Meilleure maitrise des enjeux RGPD et securite."
        },
        {
            code: "B3.2",
            intitule: "Préserver l'identité numérique de l'organisation",
            mission: "Gestion d'une identite numerique professionnelle coherente.",
            contexte: "Projet",
            outils: ["GitHub", "LinkedIn", "Portfolio"],
            preuves: ["Portfolio"],
            resultats: "Image professionnelle renforcee."
        },
        {
            code: "B3.3",
            intitule: "Sécuriser les équipements et les usages des utilisateurs",
            mission: "Application de regles de securite de base cote developpement.",
            contexte: "Formation",
            outils: ["Authentification", "Sanitization"],
            preuves: ["SP01", "SP02"],
            resultats: "Usages et acces mieux securises."
        },
        {
            code: "B3.4",
            intitule: "Garantir la disponibilité, l'intégrité et la confidentialité des services informatiques et des données de l'organisation face à des cyberattaques",
            mission: "Mise en oeuvre de controles pour la disponibilite et l'integrite.",
            contexte: "Formation",
            outils: ["MySQL", "Tests"],
            preuves: ["SP02"],
            resultats: "Applications plus fiables."
        },
        {
            code: "B3.5",
            intitule: "Assurer la cybersécurité d'une solution applicative et de son développement",
            mission: "Securisation d'applications web et API (controles, acces, validations).",
            contexte: "Formation",
            outils: ["Symfony Security", "API REST"],
            preuves: ["SP01", "SP02"],
            resultats: "Risque d'erreurs et d'abus reduit."
        }
    ],

    // =========================================================================
    // SITUATIONS PROFESSIONNELLES (E5)
    // =========================================================================
    // 4 situations professionnelles à présenter pour l'épreuve E5
    // Chaque situation doit démontrer des compétences du bloc 2 (SLAM)
    // 
    // Structure officielle E5 :
    // - Intitulé de la situation
    // - Contexte (organisation, période, etc.)
    // - Problématique / Besoin
    // - Solution proposée
    // - Compétences mobilisées
    // - Technologies utilisées
    // - Productions / Livrables
    // =========================================================================
    situations: [
        {
            id: "SP01",
            titre: "MediaTekFormation — Application web Symfony",
            contexte: "Projet scolaire — BTS SIO SLAM (CNED)",
            organisation: "CNED — formation BTS SIO",
            periode: "2024 – 2025",

            resume:
                "Projet MediatekFormation : amélioration d'une application Symfony (gestion des formations, playlists et catégories), développement du back-office, qualité de code avec SonarLint, sécurisation (CSRF, contrôles, requêtes paramétrées), tests et documentation.",

            description:
                "Projet réalisé en autonomie dans le cadre du BTS SIO option SLAM au CNED. L'application existante MediatekFormation a été enrichie (back-office, sécurité, fonctionnalités métier) dans une architecture MVC Symfony avec MySQL.",

            problematique:
                "Comment améliorer une application existante en ajoutant des fonctionnalités tout en garantissant la qualité du code, la sécurité et le bon fonctionnement global ?",

            solution:
                "Développement et maintenance évolutive sous Symfony : nettoyage du code (SonarLint), gestion des playlists avec comptage et tri, back-office pour formations / playlists / catégories, sécurisation des formulaires et des accès, tests et documentation, préparation au déploiement.",

            realisations: [
                "Nettoyage et amélioration du code existant (SonarLint)",
                "Back-office : formations, playlists, catégories ; accès administration sécurisé",
                "Playlists : nombre de formations, tri croissant / décroissant",
                "Sécurité : contrôles de saisie, requêtes paramétrées, protection CSRF",
                "Tests, documentation et participation au déploiement"
            ],

            technos: ["Symfony", "PHP", "MySQL", "HTML", "CSS", "Twig"],

            competences: ["B2.1", "B2.3", "B1.4", "B3.5"],

            preuvesLiees: [
                "Captures d'écran de l'application",
                "Compte rendu / documentation",
                "Dépôt GitHub du projet (à lier lorsque prêt)",
                "Extraits de code et schémas BDD"
            ],

            lienPage: "situation-01.html"
        },
        {
            id: "SP02",
            titre:
                "MediaTekDocuments — Application C# WinForms et API REST",
            contexte: "Projet scolaire — BTS SIO SLAM (CNED) — MediatekDocuments",
            organisation: "CNED — formation BTS SIO",
            periode: "2025",

            resume:
                "Projet MediatekDocuments : évolution d'une application C# et d'une API REST pour la gestion documentaire (livres, DVD, revues, commandes, exemplaires), authentification, sécurité, logs, tests Postman et documentation.",

            description:
                "Projet réalisé seul dans le cadre du BTS SIO option SLAM au CNED. Enrichissement de l'existant : application cliente C#, API REST et base MySQL (transactions, triggers, règles métier).",

            problematique:
                "Comment faire évoluer une application existante en respectant les contraintes fonctionnelles, la sécurité, la qualité de code et la cohérence entre l'application C# et l'API REST ?",

            solution:
                "Gestion documentaire et des commandes, suivi des exemplaires, authentification et droits, renforcement sécurité et qualité, logs, tests (Postman, unitaires), documentation et préparation au déploiement.",

            realisations: [
                "CRUD documents sécurisé (livres, DVD, revues)",
                "Gestion des commandes et suivi des exemplaires",
                "Authentification et gestion des profils / accès",
                "Sécurité, logs, tests et documentation",
                "Évolution de la BDD (transactions, triggers) en cohérence avec l'API"
            ],

            technos: ["C#", ".NET", "API REST", "MySQL", "SQL"],

            competences: ["B2.1", "B2.3", "B1.4", "B3.5"],

            preuvesLiees: [
                "Captures d'écran (documents, commandes, authentification / exemplaires)",
                "Scripts SQL, schéma ou captures de tables",
                "Compte rendu, documentation technique, plan de tests (à lier lorsque prêts)",
                "Dépôt GitHub du projet (à lier lorsque prêt)"
            ],

            lienPage: "situation-02.html"
        },
        {
            id: "SP03",
            titre:
                "Projets Android — MediaTekFormation Mobile",
            contexte: "Projet scolaire — BTS SIO SLAM (CNED) — MediatekFormation Mobile",
            organisation: "CNED — formation BTS SIO",
            periode: "2025",

            resume:
                "Projet MediatekFormation Mobile : amélioration d'une app Android (Java) avec filtrage des formations, gestion des favoris, SQLite, synchronisation via API REST, tests et documentation — travail réalisé seul.",

            description:
                "Projet réalisé dans le cadre du BTS SIO option SLAM au CNED. Évolution d'une application mobile existante : consultation et filtrage des formations, favoris stockés localement et alignés avec l'API.",

            problematique:
                "Comment enrichir une application Android existante avec filtrage et favoris tout en assurant la cohérence entre données locales (SQLite) et données distantes (API REST) ?",

            solution:
                "Développement sous Android Studio en Java, persistance SQLite, appels à l'API REST (tests Postman), synchronisation des données, tests sur émulateur ou appareil et documentation.",

            realisations: [
                "Filtrage des formations et parcours utilisateur adapté",
                "Ajout / suppression de favoris avec stockage local SQLite",
                "Synchronisation des données avec l'API REST",
                "Tests, documentation et préparation des livrables (captures, APK, dépôt)"
            ],

            technos: ["Java", "Android", "SQLite", "API REST"],

            competences: ["B2.1", "B2.2", "B2.3", "B1.4"],

            preuvesLiees: [
                "Captures d'écran de l'application",
                "Dépôt GitHub du projet (à lier lorsque prêt)",
                "APK ou package de build",
                "Documentation / compte rendu",
                "Vidéo de démonstration (si réalisée)"
            ],

            lienPage: "situation-03.html"
        }
        
    ],

    // =========================================================================
    // STAGES
    // =========================================================================
    // Contenu détaillé des stages : page pages/stages.html (statique).
    stages: [],

    /**
     * Captures d'écran par stage (dossiers assets/images/stage1 et stage2).
     * Les chemins sont résolus en JS depuis pages/stages.html (../assets/images/…).
     * Mettre à jour ce tableau si vous ajoutez ou renommez des fichiers dans ces dossiers.
     */
    stageScreenshots: [
        {
            galleryId: 1,
            folder: "stage1",
            images: [
                {
                    file: "stage1-01.png",
                    alt: "Site vitrine MTD Construction — capture 1 (navigation et en-tête)"
                },
                {
                    file: "stage1-02.png",
                    alt: "Site vitrine MTD Construction — capture 2 (contenu principal)"
                },
                {
                    file: "stage1-03.png",
                    alt: "Site vitrine MTD Construction — capture 3 (section ou mise en page)"
                },
                {
                    file: "stage1-04.png",
                    alt: "Site vitrine MTD Construction — capture 4 (page ou bloc d'information)"
                },
                {
                    file: "stage1-05.png",
                    alt: "Site vitrine MTD Construction — capture 5 (interface utilisateur)"
                }
            ]
        },
        {
            galleryId: 2,
            folder: "stage2",
            images: [
                {
                    file: "stage2-01.png",
                    alt: "Prototype de stage MTD Construction — capture 1 (fonctionnalités ou tableau de bord)"
                },
                {
                    file: "stage2-02.png",
                    alt: "Prototype de stage MTD Construction — capture 2 (interface projet ou gestion)"
                },
                {
                    file: "stage2-03.png",
                    alt: "Prototype de stage MTD Construction — capture 3 (parcours utilisateur)"
                },
                {
                    file: "stage2-04.png",
                    alt: "Prototype de stage MTD Construction — capture 4 (formulaire ou détail)"
                },
                {
                    file: "stage2-05.png",
                    alt: "Prototype de stage MTD Construction — capture 5 (vue d'ensemble du site)"
                }
            ]
        }
    ],

    // =========================================================================
    // FORMATIONS
    // =========================================================================
    formations: [
        {
            diplome: "Licence professionnelle Métiers de l’informatique : applications web",
            specialite: "Développement avancé d’applications web intranet et internet (DAWII)",
            etablissement: "IUT d’Évry, Université Évry Paris-Saclay",
            ville: "Évry-Courcouronnes",
            periode: "Depuis septembre 2026",
            description: "Parcours DAWII en cours. Je poursuis cette licence en alternance chez MTD Construction."
        },
        {
            diplome: "BTS SIO (Services Informatiques aux Organisations) – option SLAM",
            specialite: "SLAM (Solutions Logicielles et Applications Métiers)",
            etablissement: "CNED",
            ville: "À distance",
            periode: "Septembre 2023 à juillet 2026 — diplôme obtenu en juillet 2026",
            description:
                "BTS SIO option SLAM obtenu en 2026. CFA ITIS : septembre 2023 à juillet 2024 ; CNED à distance : septembre 2024 à juillet 2026. Développement d'applications, conception de solutions logicielles et gestion de bases de données."
        },
        {
            diplome: "BUT GEII — 1re année",
            specialite: "Génie Électrique et Informatique Industrielle",
            etablissement: "IUT d'Évry",
            ville: "Évry",
            periode: "Septembre 2022 à juillet 2023",
            description:
                "Première année effectuée à l'IUT d'Évry. Électronique, systèmes embarqués et informatique industrielle. Réorientation vers le BTS SIO SLAM après la première année ; le BUT n'a pas été validé."
        },
        {
            diplome: "Baccalauréat STI2D option SIN",
            specialite: "Systèmes d'Information et Numérique",
            etablissement: "Lycée Georges Brassens",
            ville: "Évry-Courcouronnes",
            periode: "Juillet 2022",
            description: "Mention Assez bien. Bases en informatique, réseaux et systèmes numériques."
        }
    ],

    // =========================================================================
    // Preuves : integrees dans chaque page de situation (plus de page dediee).
    // =========================================================================

    // =========================================================================
    // CERTIFICATIONS (optionnel)
    // =========================================================================
    certifications: [
        {
            nom: "PIX",
            organisme: "Ministère de l'Éducation nationale / Plateforme PIX",
            date: "16/02/2026",
            description: "Niveau Avancé 1, 519 points sur 895.",
            lien: "",
            fichier: "certification-pix-20260216.pdf"
        }
    ],

    // =========================================================================
    // COMPÉTENCES TECHNIQUES (pour affichage — page Formation)
    // =========================================================================
    // Aligné sur pages/competences-bts.html (affichage statique ; données de secours / cohérence)
    competencesTechniques: {
        langages: [
            { nom: "PHP", niveau: "Intermédiaire", contexte: "Développement back-end", projets: "MTD Construction, FleetCare Pro, BTS" },
            { nom: "Symfony", niveau: "Intermédiaire", contexte: "Applications web", projets: "Prototype MTD, MediatekFormation" },
            { nom: "Java", niveau: "Intermédiaire", contexte: "POO et Android", projets: "MediatekFormation Mobile" },
            { nom: "C#", niveau: "Débutant", contexte: "Application Windows WinForms et API REST", projets: "MediatekDocuments" },
            { nom: "SQL", niveau: "Intermédiaire", contexte: "Bases de données", projets: "BTS, API, Android" },
            { nom: "HTML", niveau: "Bon", contexte: "Structure des pages web", projets: "Portfolio, projets BTS" },
            { nom: "CSS", niveau: "Bon", contexte: "Mise en forme, responsive design", projets: "Portfolio, projets web" },
            { nom: "JavaScript", niveau: "Débutant", contexte: "Interactions simples", projets: "Portfolio" },
            { nom: "Twig", niveau: "Intermédiaire", contexte: "Templates côté serveur", projets: "Symfony" },
            { nom: "API REST", niveau: "Intermédiaire", contexte: "Communication entre services", projets: "API, Android" },
            { nom: "Python", niveau: "Débutant", contexte: "Apprentissage", projets: "Exercices" },
            { nom: "C", niveau: "Débutant", contexte: "Bases programmation système", projets: "BUT GEII — 1re année" }
        ],
        frameworks: [{ nom: "Laravel", utilisation: "Application de gestion d’atelier", projets: "FleetCare Pro" }],
        basesDonnees: {
            sgdb: "MySQL, PostgreSQL, SQLite",
            contexte: "Applications web, client Windows et application Android",
            operations: ["Modélisation relationnelle", "Requêtes SQL", "Persistance locale"],
            projets: "FleetCare Pro, MediaTekDocuments, MediaTekFormation Mobile"
        },
        outilsDev: [
            { nom: "Git", usage: "Versioning — BTS, stages" },
            { nom: "GitHub", usage: "Dépôts — projets" },
            { nom: "VS Code", usage: "Développement web" },
            { nom: "Android Studio", usage: "Développement mobile" },
            { nom: "Visual Studio", usage: "C# — débutant à intermédiaire" },
            { nom: "WAMP", usage: "Environnement local" },
            { nom: "phpMyAdmin", usage: "Gestion MySQL" },
            { nom: "Postman", usage: "Tests API" },
            { nom: "SQLite", usage: "Base mobile" },
            { nom: "VirtualBox", usage: "VM pour tests (débutant)" }
        ],
        methodes: [
            { titre: "Versioning (Git)", description: "Suivi des versions et branches." },
            { titre: "Travail en mode projet (Kanban)", description: "Tâches et avancement." },
            { titre: "UML", description: "Cas d’utilisation, classes." },
            { titre: "MCD / MLD / MPD", description: "Modélisation données avant SQL." },
            { titre: "Tests", description: "Vérification des parcours et tests automatisés avec Pest et PHPUnit." },
            { titre: "Débogage", description: "Erreurs, logs, IDE." },
            { titre: "Sécurité (bases)", description: "Validation, bonnes pratiques." },
            { titre: "Responsive design", description: "CSS et media queries." },
            { titre: "Documentation", description: "README et notices simples." }
        ]
    }
};

// Export pour compatibilité module (optionnel)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioData;
}

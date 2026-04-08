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
        option: "SLAM",
        annee: "2024-2026",
        etablissement: "CNED",
        ville: "Évry",
        email: "bulentkurt802@gmail.com",
        telephone: "06 38 01 83 21",
        localisation: "Évry",
        photo: "", // Désactivée temporairement : laisser vide
        /** Accueil (hero) : statut affiché sous le nom */
        titrePrincipal: "Étudiant en BTS SIO option SLAM",
        /** Texte de présentation sous le statut (page d'accueil) */
        presentationAccueil:
            "Je présente ici mon parcours, mes compétences, mes projets et mes expériences réalisés dans le cadre de mon BTS SIO SLAM.",
        objectifProfessionnel:
            "Continuer à me former en informatique pour évoluer vers un métier de développeur full stack.",
        resumeParagraphes: [],
        objectif:
            "Continuer à me former en informatique pour évoluer vers un métier de développeur full stack.",

        // Technologies maîtrisées (pour les badges)
        technos: ["JavaScript", "PHP", "SQL", "HTML/CSS", "Java"],

        // Réseaux sociaux / liens
        reseaux: {
            linkedin: "https://www.linkedin.com/in/bk910/",
            github: "https://github.com/Bulo91",
            portfolio: ""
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
            titre: "Développement et amélioration d'une application web avec Symfony",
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
                "Développement et évolution d'une application C# avec API REST pour la gestion documentaire",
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
                "Développement d'une application mobile Android avec gestion des favoris",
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

    // =========================================================================
    // FORMATIONS
    // =========================================================================
    formations: [
        {
            diplome: "BTS SIO (Services Informatiques aux Organisations) – option SLAM",
            specialite: "SLAM (Solutions Logicielles et Applications Métiers)",
            etablissement: "CNED",
            ville: "À distance",
            periode: "Depuis septembre 2023",
            description:
                "Formation à distance. Première année commencée au CFA ITIS à Évry, puis poursuite au CNED. Développement d'applications, conception de solutions logicielles et gestion de bases de données."
        },
        {
            diplome: "BUT GEII",
            specialite: "Génie Électrique et Informatique Industrielle — 1re année",
            etablissement: "IUT d'Évry",
            ville: "Évry",
            periode: "Septembre 2022 à juillet 2023",
            description:
                "Électronique, systèmes embarqués et informatique industrielle. Réorientation après 1 an vers le BTS SIO SLAM."
        },
        {
            diplome: "Baccalauréat STI2D option SIN",
            specialite: "Systèmes d'Information et Numérique",
            etablissement: "Lycée Georges Brassens",
            ville: "Évry-Courcouronnes",
            periode: "2022",
            description: "Mention Assez bien. Bases en informatique, réseaux et systèmes numériques."
        }
    ],

    // =========================================================================
    // PREUVES ET ANNEXES
    // =========================================================================
    // Documents justificatifs pour les épreuves
    // Types : document, attestation, certificat, capture, code, pdf
    // =========================================================================
    preuves: [
        {
            id: "P01",
            titre: "Tableau de synthese BTS SIO",
            type: "document",
            categorie: "Documents de reference",
            description: "Document de synthese des competences (version a deposer avant soutenance).",
            fichier: "",
            situationsLiees: ["SP01", "SP02", "SP03"]
        },
        {
            id: "P02",
            titre: "Attestations de stage",
            type: "attestation",
            categorie: "Stages",
            description: "Attestations des deux periodes de stage (fichier a deposer dans assets/documents).",
            fichier: "",
            situationsLiees: ["SP01", "SP02", "SP03"]
        },
        {
            id: "P03",
            titre: "Preuves situation SP01",
            type: "capture",
            categorie: "Situations professionnelles",
            description: "Captures, extraits de code et documentation associes a SP01.",
            fichier: "",
            situationsLiees: ["SP01"]
        },
        {
            id: "P04",
            titre: "Preuves situation SP02",
            type: "capture",
            categorie: "Situations professionnelles",
            description: "Captures, scripts SQL et elements techniques associes a SP02.",
            fichier: "",
            situationsLiees: ["SP02"]
        },
        {
            id: "P05",
            titre: "Preuves situation SP03",
            type: "capture",
            categorie: "Situations professionnelles",
            description: "Captures mobile, APK et documentation associes a SP03.",
            fichier: "",
            situationsLiees: ["SP03"]
        }
    ],

    // =========================================================================
    // CERTIFICATIONS (optionnel)
    // =========================================================================
    certifications: [
        {
            nom: "PIX",
            organisme: "Ministère de l'Éducation nationale / Plateforme PIX",
            date: "16/02/2026",
            description:
                "Évaluation et validation des compétences numériques (données, communication, sécurité, création de contenu).",
            lien: "",
            fichier: ""
        }
    ],

    // =========================================================================
    // COMPÉTENCES TECHNIQUES (pour affichage — page Formation)
    // =========================================================================
    competencesTechniques: {
        langages: [
            { nom: "HTML", niveau: "Bon", contexte: "Développement de pages web", projets: "Portfolio, projets BTS" },
            { nom: "CSS", niveau: "Bon", contexte: "Mise en forme et responsive design", projets: "Portfolio, projets web" },
            { nom: "JavaScript", niveau: "Débutant", contexte: "Dynamisation basique de pages web", projets: "Portfolio" },
            { nom: "PHP", niveau: "Intermédiaire", contexte: "Développement back-end", projets: "Symfony, projets BTS" },
            { nom: "SQL", niveau: "Intermédiaire", contexte: "Gestion de bases de données", projets: "Projets BTS, API" },
            { nom: "Java", niveau: "Intermédiaire", contexte: "Programmation orientée objet", projets: "Projets Android / BTS" },
            { nom: "C#", niveau: "Débutant", contexte: "Développement d’API", projets: "API REST C#" },
            { nom: "Python", niveau: "Débutant", contexte: "Apprentissage", projets: "Exercices" }
        ],
        frameworks: [
            { nom: "Symfony", niveau: "Intermédiaire", utilisation: "Développement web back-end", projets: "Ateliers Symfony" },
            { nom: "Bootstrap", niveau: "Bon", utilisation: "Design responsive", projets: "Portfolio / projets web" },
            { nom: "Tailwind", niveau: "Débutant", utilisation: "CSS utilitaire", projets: "Tests" },
            { nom: ".NET", niveau: "Débutant", utilisation: "Développement API", projets: "API REST C#" },
            { nom: "Android Studio", niveau: "Intermédiaire", utilisation: "Développement mobile", projets: "Projet Android" },
            { nom: "Twig", niveau: "Intermédiaire", utilisation: "Templates Symfony", projets: "Symfony" },
            { nom: "API REST", niveau: "Intermédiaire", utilisation: "Communication client/serveur", projets: "API C#, projets web" }
        ],
        basesDonnees: {
            sgdb: "MySQL",
            contexte: "Stockage et gestion de données dans des projets web",
            operations: ["SELECT", "INSERT", "UPDATE", "DELETE", "jointures simples"],
            projets: "Projets BTS, Symfony, API"
        },
        outilsDev: [
            { nom: "VS Code", usage: "Utilisation principale pour le développement web" },
            { nom: "Android Studio", usage: "Développement d’applications Android" },
            { nom: "Visual Studio", usage: "Développement en C# (.NET)" },
            { nom: "Git", usage: "Versioning de projets" },
            { nom: "GitHub", usage: "Hébergement de code et collaboration" },
            { nom: "WAMP", usage: "Serveur local pour PHP / MySQL" },
            { nom: "phpMyAdmin", usage: "Gestion des bases de données" },
            { nom: "Postman", usage: "Test d’API REST" },
            { nom: "Figma", usage: "Design d’interfaces" }
        ],
        methodes: [
            { titre: "Versioning", description: "Utilisation de Git pour suivre les modifications" },
            { titre: "Travail collaboratif", description: "Travail en groupe avec communication régulière" },
            { titre: "UML", description: "Notions de diagrammes (cas d’utilisation, classes)" },
            { titre: "MCD / MLD / MPD", description: "Modélisation de bases de données" },
            { titre: "Tests", description: "Tests manuels des fonctionnalités développées" },
            { titre: "Débogage", description: "Analyse des erreurs et recherche de solutions" },
            { titre: "Sécurité", description: "Notions de base (validation des données, gestion des accès)" },
            { titre: "Responsive design", description: "Adaptation des interfaces aux différents écrans" },
            { titre: "Accessibilité", description: "Prise en compte de la lisibilité et de la structure" },
            { titre: "Documentation", description: "Rédaction de documentation simple" }
        ]
    }
};

// Export pour compatibilité module (optionnel)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioData;
}

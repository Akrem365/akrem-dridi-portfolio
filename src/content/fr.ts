import type { Dictionary } from "./en";

// French typography: non-breaking spaces ( ) before « : ; ! ? » and in « 100 % ».
const fr: Dictionary = {
  meta: {
    title: "Akrem Dridi – Développeur Python Backend, Data Scientist & Ingénieur IA",
    jobTitle: "Développeur Python Backend, Data Scientist & Ingénieur IA",
    description:
      "Développeur Python backend et data scientist basé en Tunisie : API FastAPI, pipelines de données, machine learning et agents LLM. Top Rated sur Upwork, 14 projets.",
    ogAlt: "Akrem Dridi – Développeur Python Backend, Data Scientist & Ingénieur IA",
  },
  nav: {
    work: "Réalisations",
    experience: "Parcours",
    about: "À propos",
    contact: "Contact",
    cv: "CV",
    skip: "Aller au contenu",
    languageLabel: "Langue",
  },
  hero: {
    role: "Développeur Python Backend · Data Scientist · IA appliquée",
    value:
      "Je développe en Python des backends et des API (FastAPI, Flask), des pipelines de données temps réel, des modèles de machine learning et des agents LLM, avec l’évaluation qui prouve qu’ils fonctionnent.",
    proof: [
      "Master Data Science, mention Très Bien",
      "Top Rated sur Upwork · 100 % Job Success",
      "14 projets clients · US & UE",
    ],
    availability: "Recherche une alternance en data science · septembre 2027 · Disponible en freelance",
    location: "Basé à Tunis, Tunisie · Missions freelance à distance · Mobile partout en France pour une alternance",
    emailCta: "M’écrire",
    cvCta: "Télécharger le CV",
    photoAlt: "Portrait d’Akrem Dridi",
  },
  work: {
    title: "Réalisations choisies",
    intro:
      "Trois projets en détail : un moteur de recherche en production pour un client, ma recherche de master sur la détection de fraude et un agent LLM open source.",
    readCase: "Lire l’étude de cas",
    code: "Code",
    kinds: {
      client: "Projet client",
      research: "Recherche de master",
      oss: "Open source",
    },
  },
  moreWork: {
    title: "Autres projets clients",
    intro:
      "Réalisés via Upwork pour des clients américains et européens. Les noms des clients ne sont pas communiqués ; les détails sont partagés uniquement avec leur accord.",
    items: {
      sports: {
        title: "Moteur de prédiction multi-sports",
        text: "36 modèles de classification sur 6 sports et plus de 30 marchés de paris, entraînés sur plus de 250 000 événements. Pipeline en 5 étapes sans fuite de données, AUC hors échantillon jusqu’à 0,776 (0,5 = hasard) et filtre qui écarte les prédictions peu fiables.",
      },
      ncaa: {
        title: "Pipeline de données temps réel NCAA",
        text: "Reverse engineering d’une API GraphQL non documentée. Plus de 1 100 matchs par jour classés en cinq phases, avec des snapshots play-by-play et box-score toutes les 20 secondes et une dégradation gracieuse quand la source est instable.",
      },
      recommender: {
        title: "Assistant de recommandation produit",
        text: "E-commerce automobile. API Flask combinant extraction LLM parallélisée et recherche SQL Server, optimisée en coût et en latence sur 8 itérations mesurées, et résiliente aux deadlocks de la base.",
      },
      euroleague: {
        title: "Bot d’alerte blessures EuroLeague",
        text: "Bot Telegram qui croise trois sources pour identifier les coéquipiers qui profitent statistiquement d’une blessure annoncée. Collecte résiliente à l’anti-bot et fallback modèle pour ne perdre aucune alerte.",
      },
      monitoring: {
        title: "Plateformes de veille et de notification",
        text: "Plateformes Discord et Telegram qui diffusent des événements en temps réel par WebSockets vers une base de données, avec notifications ciblées par mots-clés, contrôle d’accès en trois couches et journal d’audit.",
      },
      iot: {
        title: "Suivi IoT de patients (projet de licence)",
        text: "Application web full-stack de suivi temps réel de patients alités, avec collecte de données par capteurs IoT et alertes automatiques en cas de situation à risque. Réalisée chez SOSEREL, Tunis.",
      },
    },
  },
  feedback: {
    title: "Ce qu’en disent mes clients",
    source: "Avis client Upwork (original en anglais)",
    quotes: [
      "It’s hard to find perfectly skilled ones sometimes. I am happy that I found Akrem. He is handling a few of my projects now. Super happy with him. Skilled and a great person.",
      "We finished the automation project in the quickest time, and it was really a great experience. Gonna hire for the next one soon I guess, haha. Have a great day!",
      "Great work! Developed a bot quickly for me. Very recommended.",
      "Great work! Definitely recommended.",
    ],
  },
  services: {
    title: "Ce que je fais",
    items: [
      {
        title: "IA appliquée & agents LLM",
        text: "Recherche augmentée (RAG, recherche hybride BM25 + vectorielle, reranking), agents avec tool calling et mémoire, garde-fous et fallback déterministe. Des harnais d’évaluation (jeux de référence, tests de non-régression) montrent qu’ils fonctionnent.",
      },
      {
        title: "Machine learning & graph ML",
        text: "Modèles supervisés, gradient boosting et réseaux de neurones sur graphe. Feature engineering sans fuite, gestion du déséquilibre de classes, backtesting et métriques choisies selon le coût réel d’une erreur.",
      },
      {
        title: "Backend Python, API & data engineering",
        text: "Pipelines temps réel et batch, ingestion asynchrone, scraping et reverse engineering d’APIs, contrôle qualité des données, puis services FastAPI/Flask déployés avec Docker, CI/CD et AWS.",
      },
    ],
  },
  experience: {
    title: "Parcours",
    items: [
      {
        role: "Développeur Python, IA appliquée & Data Engineering",
        org: "Freelance sur Upwork · Télétravail",
        period: "Oct. 2024 – aujourd’hui",
        text: "Top Rated, 100 % Job Success, 14 projets pour des clients américains et européens, dont une mission de 16 mois pour une agence américaine. Conception et livraison de bout en bout, du cadrage à la production, en tant qu’interlocuteur technique direct du client.",
      },
      {
        role: "Data Scientist, stage de fin d’études (master)",
        org: "ARSII · Sousse, Tunisie",
        period: "Janv. 2026 – mai 2026",
        text: "Détection de fraude bancaire par réseaux de neurones sur graphe hétérogène et pipeline de scoring quasi temps réel.",
      },
      {
        role: "Stage en développement logiciel, projet de fin d’études (licence)",
        org: "SOSEREL · Tunis, Tunisie",
        period: "Janv. 2024 – juin 2024",
        text: "Application web de suivi en temps réel de patients alités (React, Node.js/Express, MongoDB), capteurs IoT sur ESP32 programmés en C++ et alertes automatiques.",
      },
    ],
    educationTitle: "Formation",
    education: [
      {
        degree: "Mastère professionnel en Data Science, mention Très Bien",
        org: "Faculté des Sciences de Monastir",
        period: "2024 – 2026",
      },
      {
        degree: "Licence en Génie logiciel et Systèmes d’information",
        org: "Faculté des Sciences de Monastir",
        period: "2021 – 2024",
      },
    ],
    languagesTitle: "Langues",
    languages: "Français (C1) · Anglais (C1)",
  },
  skills: {
    title: "Boîte à outils",
    groups: [
      { name: "Langages & data", items: "Python, SQL, C, C++, Pandas, NumPy, scikit-learn" },
      { name: "Machine learning", items: "PyTorch, PyTorch Geometric, XGBoost, LightGBM, Focal Loss, backtesting, PR-AUC / ROC-AUC / Brier / KS" },
      { name: "IA appliquée", items: "Intégration de LLM, tool calling, agents, RAG, recherche hybride (BM25 + vectoriel, RRF), embeddings, reranking, harnais d’évaluation" },
      { name: "Data engineering", items: "ETL/ELT, collecte temps réel, AsyncIO, Playwright, Selenium, reverse engineering REST & GraphQL" },
      { name: "Backend", items: "FastAPI, Flask, Django, WebSockets, SQLAlchemy, Pydantic" },
      { name: "Bases de données", items: "PostgreSQL (pgvector, full-text), SQL Server, MongoDB, Neo4j, Redis" },
      { name: "Cloud & DevOps", items: "AWS, Docker, CI/CD, Git, Linux" },
      { name: "Visualisation", items: "Streamlit, Plotly" },
    ],
  },
  about: {
    title: "À propos",
    paragraphs: [
      "Je suis data scientist et développeur Python. Depuis 2024, j’ai livré 14 projets pour des clients aux États-Unis et en Europe : moteurs de recherche, modèles de prédiction, pipelines temps réel et bots, en menant chacun d’un besoin encore flou jusqu’à un système en production.",
      "Ce qui compte le plus pour moi, c’est de pouvoir faire confiance à un modèle. Pour mon mémoire de master, j’ai construit un réseau de neurones sur graphe pour la détection de fraude, et le plus utile a été de repérer une fuite de données qui rendait la validation bien trop optimiste (ROC-AUC de 0,93 en validation contre 0,51 en test). Je travaille de la même façon pour mes clients : baselines, métriques honnêtes et solutions de repli quand quelque chose échoue.",
      "Je recherche une alternance en data science ou en IA appliquée à partir de septembre 2027, et je continue à accepter des missions freelance.",
    ],
  },
  contact: {
    title: "Parlons-en",
    text: "Un poste, un projet ou une question sur mon travail ? L’e-mail est le moyen le plus rapide de me joindre. Je réponds en général sous un jour ouvré.",
    copy: "Copier l’adresse",
    copied: "Copiée",
    gmail: "Gmail",
    mailApp: "App mail",
  },
  footer: {
    legal: "Mentions légales & confidentialité",
    updated: "Dernière mise à jour :",
  },
  caseStudy: {
    back: "Toutes les réalisations",
    context: "Le problème",
    approach: "Approche",
    architecture: "Architecture",
    evaluation: "Évaluation",
    engineering: "Ingénierie",
    results: "Résultats",
    stack: "Stack",
    code: "Voir le code sur GitHub",
    confidential: "Projet client : le code et les données sont privés, cette page présente donc uniquement l’architecture et les résultats.",
    cta: "Un projet de ce type à réaliser ?",
    next: "Étude de cas suivante",
  },
  projects: {
    joboola: {
      title: "Joboola : recherche hybride par IA sur 194 000 offres d’emploi",
      kicker: "Moteur de recherche d’emploi propulsé par l’IA",
      summary:
        "Une recherche hybride mots-clés + sémantique qui répond en moins de 100 ms, avec un reranking LLM qui ne fait jamais tomber la recherche.",
      metrics: [
        { value: "194 K", label: "offres d’emploi indexées" },
        { value: "< 100 ms", label: "latence de la recherche hybride" },
        { value: "BM25 + vecteurs", label: "classements fusionnés par RRF, puis reclassés par un LLM" },
      ],
      context:
        "La recherche d’emploi échoue de deux façons opposées. La recherche par mots-clés rate les offres formulées autrement que la requête, et la recherche purement sémantique renvoie des résultats proches par le sens mais faux sur des points précis, comme un intitulé de poste ou une technologie. Joboola avait besoin des deux formes de pertinence sur 194 000 offres, avec une réponse instantanée.",
      approach: [
        "Exécuter deux moteurs en parallèle dans PostgreSQL : la recherche plein texte BM25 pour les termes exacts et la recherche de similarité pgvector sur des embeddings pour le sens.",
        "Fusionner les deux classements avec Reciprocal Rank Fusion (RRF), qui les combine selon le rang pour qu’aucune échelle de score ne domine.",
        "Reclasser les meilleurs candidats avec un LLM, derrière un fallback déterministe : si l’étape LLM échoue ou est trop lente, le classement fusionné est renvoyé au lieu d’une erreur.",
        "Déployer sur AWS avec CI/CD pour que chaque changement passe par le même chemin testé.",
      ],
      diagram: {
        caption: "Chemin d’une requête : deux moteurs, une fusion, puis un reranking avec repli sûr.",
        steps: [
          "Requête utilisateur",
          ["BM25 plein texte (PostgreSQL)", "Recherche vectorielle (pgvector)"],
          "Fusion RRF",
          "Reranking LLM · fallback déterministe",
          "Résultats en < 100 ms",
        ],
      },
      evaluation: [
        "Un harnais d’évaluation vérifie le comportement de la recherche, pour que chaque changement soit mesuré avant d’être déployé plutôt que jugé à l’œil.",
      ],
      engineering: [
        "Recherche en moins de 100 ms sur 194 000 offres.",
        "Le LLM est une amélioration, pas un point de défaillance unique : la recherche fonctionne sans lui.",
        "Déploiement AWS avec CI/CD.",
      ],
    },
    "fraud-gnn": {
      title: "Détecter les réseaux de fraude à la carte avec un réseau de neurones sur graphe",
      kicker: "Détection de fraude bancaire · ARSII",
      summary:
        "Un GNN hétérogène trois fois plus précis que XGBoost pour signaler la fraude, avec détection des réseaux de fraude coordonnés.",
      metrics: [
        { value: "72,2 %", label: "de précision : environ 3 alertes sur 4 sont de vraies fraudes, contre 23,4 % pour XGBoost à recall comparable (77,8 %)" },
        { value: "0,832", label: "de PR-AUC avec 1 fraude pour 845 transactions" },
        { value: "14", label: "réseaux de fraude coordonnés détectés (1 138 cartes, 346 marchands)" },
      ],
      context:
        "La fraude à la carte est rare (ici, 1 transaction frauduleuse sur 845) et de plus en plus coordonnée : des réseaux de cartes et de marchands agissent ensemble. Un modèle qui évalue chaque transaction isolément passe à côté de ces relations, et avec un tel déséquilibre, un modèle peut sembler précis tout en noyant les analystes sous les fausses alertes.",
      approach: [
        "Modéliser les données comme un graphe hétérogène de 16,9 millions de nœuds répartis sur 4 types d’entités, pour que le modèle voie qui transige avec qui.",
        "Entraîner TxHeteroSAGE, un modèle GraphSAGE hétérogène de 516 K paramètres sous PyTorch Geometric, avec une Focal Loss pour concentrer l’apprentissage sur les rares cas de fraude. Entraînement entièrement sur CPU, sans GPU.",
        "Comparer chaque résultat à une baseline XGBoost.",
        "Projeter le graphe biparti cartes–marchands et appliquer l’algorithme de Louvain pour faire ressortir les réseaux de fraude coordonnés, avec des facteurs de lift jusqu’à 4,8×.",
        "Le mettre en service : pipeline de scoring quasi temps réel (25 transactions/s), dashboard Streamlit et couche Neo4j pour l’investigation des réseaux.",
      ],
      diagram: {
        caption: "Des transactions brutes aux alertes scorées et à l’investigation des réseaux.",
        steps: [
          "Transactions",
          "Graphe hétérogène · 4 types d’entités · gel temporel",
          ["TxHeteroSAGE (Focal Loss)", "Détection de réseaux (Louvain)"],
          "Scoring quasi temps réel · 25 tx/s",
          "Dashboard Streamlit + investigation Neo4j",
        ],
      },
      evaluation: [
        "La métrique principale est la PR-AUC, pas la ROC-AUC ni l’accuracy : avec 1 fraude sur 845, c’est elle qui reflète l’utilité réelle des alertes.",
        "Détection d’une fuite de données : ROC-AUC de 0,93 en validation mais seulement 0,51 en test. Corrigée par un gel des statistiques historiques en deux passes, pour que chaque partition ne voie que le passé, et vérifiée sur les trois partitions.",
        "Résultat face à XGBoost : 72,2 % contre 23,4 % de précision à recall comparable (77,8 %). Environ 3 alertes sur 4 sont de vraies fraudes au lieu d’1 sur 4, et les analystes perdent beaucoup moins de temps sur les fausses alertes.",
      ],
      engineering: [
        "Graphe de 16,9 M de nœuds entraîné uniquement sur CPU.",
        "Générateur de données synthétiques dans le dépôt open source, pour reproduire le pipeline sans les données d’origine.",
        "Scoring quasi temps réel à 25 tx/s, avec dashboard et base orientée graphe pour les analystes.",
      ],
      note: "Le dépôt public inclut un générateur de données synthétiques ; les chiffres ci-dessus sont ceux du mémoire.",
    },
    "fraud-agent": {
      title: "Un agent LLM pour interroger un graphe de transactions en langage naturel",
      kicker: "Agent LLM open source",
      summary:
        "L’investigation de fraude en langage naturel sur un graphe, via le tool calling natif, mesurée par un harnais d’évaluation de 20 cas.",
      metrics: [
        { value: "4", label: "outils sur le graphe à disposition de l’agent" },
        { value: "20", label: "cas d’évaluation : choix de l’outil et justesse de la réponse" },
        { value: "Multi-tours", label: "mémoire conversationnelle avec limite d’itérations" },
      ],
      context:
        "Une fois qu’un modèle signale une activité suspecte, l’analyste doit encore enquêter : quels marchands cette carte partage-t-elle avec d’autres, fait-elle partie d’un réseau ? Écrire une requête sur le graphe pour chaque question prend du temps. L’objectif : permettre à l’analyste de poser sa question en langage naturel et d’obtenir des réponses fondées sur le graphe, pas inventées par le modèle.",
      approach: [
        "Donner au LLM quatre outils via le tool calling natif : profil de carte, profil de marchand, marchands partagés et appartenance à un réseau.",
        "Conserver la mémoire conversationnelle entre les tours pour que les questions de suivi fonctionnent naturellement.",
        "Limiter le nombre d’itérations de tool calling pour que l’agent ne puisse pas boucler indéfiniment.",
      ],
      diagram: {
        caption: "Le modèle choisit l’outil à appeler ; les réponses reposent sur les données du graphe.",
        steps: [
          "Question de l’analyste",
          "Agent LLM · mémoire · limite d’itérations",
          ["Profils carte & marchand", "Marchands partagés", "Appartenance à un réseau"],
          "Réponse fondée sur les données",
        ],
      },
      evaluation: [
        "Un harnais d’évaluation de 20 cas vérifie deux choses séparément : l’agent a-t-il choisi le bon outil, et la réponse finale est-elle correcte ?",
        "Les séparer permet de savoir si une mauvaise réponse vient d’un mauvais choix d’outil ou d’un mauvais raisonnement sur les bonnes données.",
      ],
      engineering: [
        "Fonctionne entièrement sur des données synthétiques : chacun peut le cloner et le lancer.",
        "La limite d’itérations et les outils explicites gardent un comportement borné et auditable.",
      ],
    },
  },
  legal: {
    title: "Mentions légales & confidentialité",
    publisherTitle: "Éditeur",
    publisher: "Akrem Dridi, data scientist indépendant, Tunis, Tunisie.",
    contact: "Contact",
    hostTitle: "Hébergement",
    host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com).",
    privacyTitle: "Confidentialité",
    privacy: [
      "Ce site n’utilise ni cookies publicitaires ni cookies de suivi, et ne comporte pas de formulaire de contact.",
      "La fréquentation est mesurée avec Vercel Web Analytics, sans cookie : les pages vues sont comptées à partir d’un hash anonymisé de la requête, supprimé après 24 heures, et seules des données agrégées sont conservées.",
      "Un petit cookie fonctionnel mémorise votre choix de langue lorsque vous utilisez le sélecteur de langue.",
      "Si vous m’écrivez, votre message sert uniquement à vous répondre et n’est pas conservé plus longtemps que nécessaire à notre échange. Vous pouvez demander sa suppression à tout moment.",
    ],
  },
  notFound: {
    title: "Page introuvable",
    text: "Cette page n’existe pas ou a été déplacée.",
    back: "Retour à l’accueil",
  },
};

export default fr;
